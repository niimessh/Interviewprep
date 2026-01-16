import './App.css'
import { Routes, Route } from "react-router-dom";
import Landing from './Pages/Landing/Landing'
import StudentLogin from './Pages/Auth/StudentLogin';
import StudentRegistration from './Pages/Auth/StudentRegistration';
import ForgotPassword from './Pages/Auth/ForgotPassword';
import Dashboard from './Pages/Student/Dashboard';
import TopicList from './Pages/aptitude/TopicList';
import Test from './Pages/aptitude/Test';
import Result from './Pages/aptitude/Result';
import CoreTest from './Pages/CoreSubjects/CoreTest';
import CoreResult from './Pages/CoreSubjects/CoreResult';


function App() {
  

  return (
    
      
      <Routes>
        {/* Home */}
        <Route path='/' element={<Landing/>} />
         
        {/* Auth */}
        <Route path="/auth/login" element={<StudentLogin />} />
        <Route path="/auth/register" element={<StudentRegistration />} />
        <Route path="/auth/forgot-password" element={<ForgotPassword />} />

        {/* Student Dashboard */}
        <Route path="/student/dashboard" element={<Dashboard />} />

        {/*aptitude */}
        <Route path="/aptitude" element={<TopicList />} />
        <Route path="/aptitude/test" element={<Test />} />
        <Route path="/aptitude/result" element={<Result />} />

        {/*coresubject*/}
        <Route path="/core-subjects" element={<SubjectList />} />
        <Route path="/core-test/:subjectId" element={<CoreTest />} />
        <Route path="/core-result" element={<CoreResult />} />





        {/* Fallback */}
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    
     
    
  )
}

export default App
