import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Bool "mo:core/Bool";
import Principal "mo:core/Principal";
import Int "mo:core/Int";
import Migration "migration";

(with migration = Migration.run)
actor {
  type Notes = Map.Map<Text, Text>;
  type CheckIns = Map.Map<Int, Bool>;
  type TrackerData = Map.Map<Text, (Text, CheckIns)>;
  type UserData = (Notes, TrackerData);

  let users = Map.empty<Principal, UserData>();

  func getUserData(caller : Principal) : UserData {
    switch (users.get(caller)) {
      case (?userData) { userData };
      case (null) {
        let newUserData = (Map.empty<Text, Text>(), Map.empty<Text, (Text, CheckIns)>());
        users.add(caller, newUserData);
        newUserData;
      };
    };
  };

  public type DashboardWidget = {
    widgetType : Text;
    data : Text;
  };

  func getAuthStatusWidget(isAnonymous : Bool, principal : Principal) : DashboardWidget {
    {
      widgetType = "Authentication Status";
      data = if (isAnonymous) {
        "Anonymous";
      } else {
        "Authenticated: " # principal.toText();
      };
    };
  };

  func getMostRecentTrackerWidget(trackers : TrackerData) : ?DashboardWidget {
    let trackerArray = trackers.toArray();
    if (trackerArray.size() == 0) { return null };
    let (name, (description, _)) = trackerArray[0];

    ?{
      widgetType = "Most Recent Tracker";
      data = name # " - " # description;
    };
  };

  func getWeeklyCheckInsWidget(trackers : TrackerData) : DashboardWidget {
    let now = Time.now();
    let weekInNanos = 7 * 24 * 60 * 60 * 1_000_000_000;

    let trackersValues = List.fromIter<(Text, CheckIns)>(trackers.values());
    let totalCheckIns = trackersValues.foldRight(
      0,
      func((_, checkIns), acc) {
        let entries = List.fromIter(checkIns.entries());
        acc + entries.foldRight(
          0,
          func((ts, checked), innerAcc) {
            switch (checked, (now - ts <= weekInNanos)) {
              case (true, true) { innerAcc + 1 };
              case (_, _) { innerAcc };
            };
          },
        );
      },
    );

    {
      widgetType = "Weekly Check-Ins";
      data = totalCheckIns.toText() # " check-ins this week";
    };
  };

  public query ({ caller }) func getDashboardWidgets(isAnonymous : Bool) : async [DashboardWidget] {
    let principal = if (isAnonymous) {
      Principal.fromText("2vxsx-fae");
    } else {
      caller;
    };

    let authWidget = getAuthStatusWidget(isAnonymous, principal);

    switch (users.get(principal)) {
      case (null) { [authWidget] };
      case (?userData) {
        let (_, trackers) = userData;
        let mostRecentTrackerWidget = getMostRecentTrackerWidget(trackers);
        let weeklyCheckInsWidget = getWeeklyCheckInsWidget(trackers);

        switch (mostRecentTrackerWidget) {
          case (?trackerWidget) {
            [authWidget, trackerWidget, weeklyCheckInsWidget];
          };
          case (null) {
            [authWidget, weeklyCheckInsWidget];
          };
        };
      };
    };
  };

  public shared ({ caller }) func createNote(title : Text, body : Text) : async () {
    let (notes, trackers) = getUserData(caller);
    notes.add(title, body);
    users.add(caller, (notes, trackers));
  };

  public query ({ caller }) func getNotes(anonymous : Bool) : async [(Text, Text)] {
    let principal = if (anonymous) { Principal.fromText("2vxsx-fae") } else { caller };
    let (notes, _) = getUserData(principal);
    notes.toArray();
  };

  public shared ({ caller }) func updateNote(title : Text, body : Text) : async () {
    let (notes, trackers) = getUserData(caller);
    if (not notes.containsKey(title)) {
      Runtime.trap("Note does not exist");
    };
    notes.add(title, body);
    users.add(caller, (notes, trackers));
  };

  public shared ({ caller }) func deleteNote(title : Text) : async () {
    let (notes, trackers) = getUserData(caller);
    if (not notes.containsKey(title)) {
      Runtime.trap("Note does not exist");
    };
    notes.remove(title);
    users.add(caller, (notes, trackers));
  };

  public shared ({ caller }) func createTracker(name : Text, description : Text) : async () {
    let (notes, trackers) = getUserData(caller);
    if (trackers.containsKey(name)) {
      Runtime.trap("Tracker already exists");
    };
    trackers.add(name, (description, Map.empty<Int, Bool>()));
    users.add(caller, (notes, trackers));
  };

  public shared ({ caller }) func checkIn(trackerName : Text, checked : Bool) : async () {
    let (notes, trackers) = getUserData(caller);
    switch (trackers.get(trackerName)) {
      case (null) { Runtime.trap("Tracker not found") };
      case (?trackerData) {
        let (description, checkIns) = trackerData;
        checkIns.add(Time.now(), checked);
        trackers.add(trackerName, (description, checkIns));
        users.add(caller, (notes, trackers));
      };
    };
  };

  public query ({ caller }) func getTrackerHistory(trackerName : Text, anonymous : Bool) : async [(Int, Bool)] {
    let principal = if (anonymous) { Principal.fromText("2vxsx-fae") } else { caller };
    let (_, trackers) = getUserData(principal);
    switch (trackers.get(trackerName)) {
      case (null) { Runtime.trap("Tracker not found") };
      case (?trackerData) {
        let (_, checkIns) = trackerData;
        checkIns.toArray();
      };
    };
  };
};
