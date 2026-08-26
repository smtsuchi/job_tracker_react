import React, { useState, lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import './css/DragBox.css';
import './css/index.css';
import './css/Glass.css';
import LandingNav from "./components/navbar/LandingNav";
import Container from "./components/Container";
import Loading from "./components/Loading";

// Route-level code splitting. Each of these pulls in a heavy dependency that no
// other route needs — Tracker owns @hello-pangea/dnd, JobDetails/AddJob own
// react-calendar, Auth owns motion — so they load only when their route does.
const AddJob = lazy(() => import("./components/AddJob"));
const Auth = lazy(() => import("./views/Auth"));
const JobDetails = lazy(() => import("./views/JobDetails"));
const Tracker = lazy(() => import("./views/Tracker"));
const LandingPage = lazy(() => import("./components/Landing/LandingPage"));
const DemoError = lazy(() => import("./Demo/DemoError"));

const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  const getUserFromLS = () => {
    const user = localStorage.getItem('tracker_user');
    if (user){
      return JSON.parse(user)
    }
    return {}
  }
  const [currentUser, setCurrentUser] = useState(getUserFromLS());
  const [columnMap, setColumnMap] = useState({ wishlist: [], applied: [], interviewing: [], offer: [] });
  return (
      <>
        <LandingNav currentUser={currentUser} setCurrentUser={setCurrentUser}/>
        {/* The modal gets its own boundary with no fallback so opening it never
            blanks the page underneath while its chunk loads. */}
        <Suspense fallback={null}>
          {isOpen ? <AddJob columnMap={columnMap} currentUser={currentUser} isOpen={isOpen} setIsOpen={setIsOpen} setColumnMap={setColumnMap} /> : null}
        </Suspense>
        <main className="pt-24">
          <Container>
            <Suspense fallback={<Loading />}>
              <Routes>
                {!currentUser.token?(
                  <>
                    <Route path='' element={<LandingPage/>} />
                    <Route path='/connect' element={<Auth setCurrentUser={setCurrentUser}/>} />
                  </>
                ):(
                  <>
                    <Route path='' element={<Tracker isOpen={isOpen} setIsOpen={setIsOpen} currentUser={currentUser} columnMap={columnMap} setColumnMap={setColumnMap} />} />
                    <Route path='/jobs/:jobId' element={<JobDetails currentUser={currentUser} />} />
                  </>
                )}
                <Route path='/demo/*' element={<DemoError />} />
              </Routes>
            </Suspense>
          </Container>
        </main>
      </>
    )
};
export default App;
