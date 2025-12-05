import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import StudentTable from './studenttable';
import CreateStudent from './createstudent';
import EditStudent from './editstudent';
import ViewDetails from './viewdetails';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentTable />} />
        <Route path="/student/create" element={<CreateStudent />} />
        <Route path="/student/edit/:studentid" element={<EditStudent />} />
        <Route path="/student/view/:studentid" element={<ViewDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;