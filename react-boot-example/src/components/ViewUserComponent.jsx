import React, { Component } from "react";
import UserService from "../Services/UserService";

class ViewUserComponent extends Component {
  state = {};

  ViewUser(userId) {
    return UserService.getUserById(userId);
  }
}

export default ViewUserComponent;
