import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import HomePage from "./pages/Home/Home";
import SignUp from "./pages/SignUp/SignUp";
import Treatment from "./pages/Treatment/Treatment";
import BloodTest from "./pages/BloodTest/BloodTest";
import SignIn from "./pages/SignIn/SignIn";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import MemberDetailPage from "./pages/MemberDetail/MemberDetailPage";
import MemberList from "./pages/MemberList/MemberList";
import MedicalSheet from "./pages/MedicalSheet/MedicalSheet";
import RawResponse from "./pages/RawResponse/RawResponse";
import ProfileSetting from "./pages/ProfileSetting/ProfileSetting";

const routes = [
  { path: "/", element: <HomePage /> },
  { path: "/sign-up", element: <SignUp /> },
  { path: "/sign-in", element: <SignIn /> },
  { path: "/treatment-recommendation", element: <Treatment /> },
  { path: "/blood-test", element: <BloodTest /> },
  { path: "/member-detail/:email", element: <MemberDetailPage /> },
  { path: "/member-list", element: <MemberList /> },
  { path: "/medical-sheet", element: <MedicalSheet /> },
  { path: "/raw-response", element: <RawResponse /> },
  { path: "/profile-setting", element: <ProfileSetting /> },

];

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          {routes.map((route, index) => (
            <Route key={index} path={route.path} element={route.element} />
          ))}
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
