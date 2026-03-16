import React from 'react';
import {getUserData} from "../../utils/Auth";
import LogoutButton from "../../components/Buttons/Logout";

function Dashboard() {
  const user = getUserData()

  return (
    <>
     Welcome!
      <LogoutButton buttonType={'outline'} />
    </>
  )
}

export default Dashboard;