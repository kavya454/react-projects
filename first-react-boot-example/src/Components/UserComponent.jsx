import React from "react";
import UserService from "../Services/UserService";

class UserComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      users: [],
    };
    this.addUser = this.addUser.bind(this);
    this.editUser = this.editUser.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
  }

  componentDidMount() {
    UserService.getUsers().then((response) => {
      this.setState({ users: response.data });
    });
  }

  handleDelete(userId) {
    console.log("User Id Front end " + userId);
    UserService.deleteUser(userId);
    this.componentDidMount();
  }

  editUser(userId) {
    this.props.history.push("/add-user/${userId}");
  }

  addUser() {
    this.props.history.push("/add-user/_add");
  }

  viewUser(userId) {
    this.props.history.push(`/view-user/${id}`);
  }
  render() {
    return (
      <div>
        <h1 className="text-center"> Users List</h1>

        <div align="right">
          <button
            type="button"
            className="btn btn-primary"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
            onClick={this.addUser}
          >
            Create New User
          </button>

          <div
            className="modal fade"
            id="staticBackdrop"
            data-bs-backdrop="static"
            data-bs-keyboard="false"
            tabIndex="-1"
            aria-labelledby="staticBackdropLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title" id="staticBackdropLabel">
                    Modal title
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  ></button>
                </div>
                <div className="modal-body">...kavya sree</div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    data-bs-dismiss="modal"
                  >
                    Close
                  </button>
                  <button type="button" className="btn btn-primary">
                    Understood
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <table className="table table-striped">
          <thead>
            <tr>
              <td> User Id</td>
              <td> User First Name</td>
              <td> User Last Name</td>
              <td> User Email Id</td>
              <td>User Action</td>
            </tr>
          </thead>
          <tbody>
            {this.state.users.map((user) => (
              <tr key={user.id}>
                <td> {user.id}</td>
                <td> {user.firstName}</td>
                <td> {user.lastName}</td>
                <td> {user.email}</td>
                <td>
                  <button
                    onClick={() => this.editUser(user.id)}
                    className="btn btn-info"
                  >
                    Update{" "}
                  </button>
                  <button
                    style={{ marginLeft: "10px" }}
                    onClick={() => this.handleDelete(user.id)}
                    className="btn btn-danger"
                  >
                    Delete{" "}
                  </button>
                  <button
                    style={{ marginLeft: "10px" }}
                    onClick={() => this.viewUser(user.id)}
                    className="btn btn-info"
                  >
                    View{" "}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

export default UserComponent;
