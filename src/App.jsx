import CounterApp from './components/hooks-practice/CounterApp';
import ToggleVisibility from './components/hooks-practice/ToggleVisibility';
import BackgroundColorChanger from './components/hooks-practice/BackgroundColorChanger';
import SimpleForm from './components/hooks-practice/SimpleForm';

function App() {
    return (
        <div
            style={{
                minHeight: '100vh',
                padding: '40px',
                textAlign: 'center',
                boxSizing: 'border-box'
            }}
        >
            <h1>React Hooks Practice</h1>

            <CounterApp />

            <ToggleVisibility />

            <BackgroundColorChanger />

            <SimpleForm />
        </div>
    );
}

export default App;