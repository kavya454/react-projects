import React from 'react';
import logo from './logo.svg';
import './App.css';
import {BrowserRouter as Router, Route, Switch} from 'react-router-dom'
import UserComponent from './Components/UserComponent';

import CreateUserComponent from './components/CreateUserComponent';
import ViewUserComponent from './components/ViewUserComponent';

function App() {
  return (
    <div>
        <Router>
              <HeaderComponent />
                <div className="container">
                    <Switch> 
                          <Route path = "/" exact component = {UserComponent}></Route>
                          <Route path = "/Users" component = {UserComponent}></Route>
                          <Route path = "/add-User/:id" component = {CreateUserComponent}></Route>
                          <Route path = "/view-User/:id" component = {ViewUserComponent}></Route>
                          {/* <Route path = "/update-User/:id" component = {UpdateUserComponent}></Route> */}
                    </Switch>
                </div>
              <FooterComponent />
        </Router>
    </div>
    
  );
}

export default App;