import { Provider } from 'react-redux';
import { BrowserRouter, Route, Routes } from 'react-router';
import { FormPage } from 'pages/forms';
import { HomePage } from 'pages/home';
import { SubscriptionPage } from 'pages/subscription';
import { TaskPage } from 'pages/tasks';
import { routes } from 'shared/config/routes';
import { store } from 'app/model/store';

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path={routes.home} element={<HomePage />} />
          <Route path={routes.taskpage} element={<TaskPage />} />
          <Route path={routes.formpage} element={<FormPage />} />
          <Route path={routes.subscription} element={<SubscriptionPage />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
};

export default App;
