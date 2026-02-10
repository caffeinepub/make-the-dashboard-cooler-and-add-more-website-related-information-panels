import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Bool "mo:core/Bool";
import Int "mo:core/Int";

module {
  type Notes = Map.Map<Text, Text>;
  type CheckIns = Map.Map<Int, Bool>;
  type TrackerData = Map.Map<Text, (Text, CheckIns)>;
  type UserData = (Notes, TrackerData);

  type OldActor = {
    users : Map.Map<Principal, UserData>;
  };

  type NewActor = {
    users : Map.Map<Principal, UserData>;
  };

  public func run(old : OldActor) : NewActor {
    old;
  };
};
