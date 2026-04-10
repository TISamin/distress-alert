module {
  public type EmergencyContact = {
    phone : Text;
    email : Text;
  };

  public type AlertResult = {
    #ok;
    #err : Text;
  };
};
