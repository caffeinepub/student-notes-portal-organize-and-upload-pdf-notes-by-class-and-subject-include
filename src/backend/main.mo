import Map "mo:core/Map";
import Set "mo:core/Set";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Time "mo:core/Time";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  type Note = {
    id : Text;
    name : Text;
    blob : Storage.ExternalBlob;
    uploadTime : Time.Time;
  };

  let schoolClassMap = Map.empty<Text, Set.Set<Text>>();
  let notesBySchoolClass = Map.empty<Text, Map.Map<Text, Note>>();
  let class11 = "Class 11";

  public shared ({ caller }) func createSchoolClass(schoolClassName : Text) : async () {
    if (schoolClassMap.containsKey(schoolClassName)) { return };
    let subjects = Set.empty<Text>();
    schoolClassMap.add(schoolClassName, subjects);
  };

  public shared ({ caller }) func addSubject(schoolClassName : Text, subjectName : Text) : async () {
    switch (schoolClassMap.get(schoolClassName)) {
      case (null) { return };
      case (?subjects) {
        if (subjects.contains(subjectName)) { return };
        subjects.add(subjectName);
      };
    };
  };

  public shared ({ caller }) func addNote(schoolClassName : Text, subjectName : Text, noteId : Text, noteName : Text, file : Storage.ExternalBlob) : async () {
    if (not schoolClassMap.containsKey(schoolClassName)) { return };

    let note : Note = {
      id = noteId;
      name = noteName;
      blob = file;
      uploadTime = Time.now();
    };

    let subjectNotes = switch (notesBySchoolClass.get(schoolClassName)) {
      case (null) {
        let newClassNotes = Map.empty<Text, Note>();
        newClassNotes.add(subjectName, note);
        notesBySchoolClass.add(schoolClassName, newClassNotes);
        newClassNotes;
      };
      case (?existingNotes) {
        existingNotes.add(subjectName, note);
        existingNotes;
      };
    };
  };

  public query ({ caller }) func getAllSchoolClasses() : async [Text] {
    let allSchoolClasses = schoolClassMap.keys().toArray();
    if (allSchoolClasses.find(func(schoolClass) { schoolClass == class11 }) == null) {
      return allSchoolClasses.concat([class11]);
    };
    allSchoolClasses;
  };

  public query ({ caller }) func getSubjectsForSchoolClass(schoolClassName : Text) : async [Text] {
    switch (schoolClassMap.get(schoolClassName)) {
      case (null) { [] };
      case (?subjects) { subjects.toArray() };
    };
  };

  public query ({ caller }) func getLatestNotes(schoolClassName : Text, subjectName : Text) : async [Note] {
    switch (notesBySchoolClass.get(schoolClassName)) {
      case (null) { [] };
      case (?subjectNotes) {
        let notes = subjectNotes.values().toArray();
        notes.filter(func(note) { note.id.contains(#text subjectName) });
      };
    };
  };

  public query ({ caller }) func getNoteBlob(schoolClassName : Text, noteId : Text) : async ?Storage.ExternalBlob {
    switch (notesBySchoolClass.get(schoolClassName)) {
      case (null) { null };
      case (?subjectNotes) {
        switch (subjectNotes.get(noteId)) {
          case (null) { null };
          case (?note) { ?note.blob };
        };
      };
    };
  };
};
