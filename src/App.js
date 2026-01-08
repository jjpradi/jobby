import './App.css'

import ProtectedRoute from './components/ProtectedRoute'

// These are the lists used in the application. You can move them to any component needed.
const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

import NotFound from './components/NotFound'
import JobItemDetails from './components/JobItemDetails'
import Home from './components/Home'
import Jobs from './components/Jobs'
import {Route, BrowserRouter, Switch} from 'react-router-dom'
import Login from './components/Login'

// Replace your code here
const App = () => (
  <BrowserRouter>
    <Switch>
      <ProtectedRoute exact component={Home} path='/' />

      <Route exact component={Login} path='/login' />

      <ProtectedRoute
        employmentTypesList={employmentTypesList}
        salaryRangesList={salaryRangesList}
        exact
        component={Jobs}
        path='/jobs'
      />

      <ProtectedRoute component={JobItemDetails} path='/jobs/:id' />
      <Route component={NotFound} />
    </Switch>
  </BrowserRouter>
)

export default App
