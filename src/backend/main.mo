import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Iter "mo:core/Iter";

actor {
  type Submission = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let submissions = Map.empty<Text, Submission>();

  public shared ({ caller }) func submit(name : Text, email : Text, message : Text, id : Text) : async () {
    let submission : Submission = {
      name;
      email;
      message;
      timestamp = Time.now();
    };

    submissions.add(id, submission);
  };

  public query ({ caller }) func getAllSubmissions() : async [Submission] {
    submissions.values().toArray();
  };

  public query ({ caller }) func getSubmission(id : Text) : async ?Submission {
    submissions.get(id);
  };
};
