import { Provider } from 'react-redux';
import { TaskPage } from 'pages/tasks';
import { store } from 'app/model/store';

const App = () => {
  return (
    <Provider store={store}>
      <TaskPage />
    </Provider>
  );
};

export default App;
