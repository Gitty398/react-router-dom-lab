import { useState } from "react";
import { Route, Routes } from "react-router";
import MailboxDetails from "./components/MailboxDetails/MailboxDetails";
import MailboxForm from "./components/MailboxForm/MailboxForm";
import MailboxList from "./components/MailboxList/MailboxList";
import NavBar from "./components/NavBar/NavBar";
import "./index.css"




const App = () => {

  const [mailboxes, setMailboxes] = useState([]);

  const addBox = (box) => {
    setMailboxes([...mailboxes, { ...box, _id: mailboxes.length + 1 }])
  }


  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<main><h1>Post Office</h1></main>} />

        <Route path="/mailboxes" element={<MailboxList mailboxes={mailboxes} />} />

        <Route path="/new-mailbox" element={<MailboxForm addBox={addBox} />} />

        <Route path="/mailboxes/:mailboxId" element={<MailboxDetails mailboxes={mailboxes} />} />

      </Routes>



    </>
  )
};

export default App;
