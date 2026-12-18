import { Button } from "./components/ui/Button";
import { Alert } from "./components/ui/Alert";

export default function App() {
  return (
    <div className="App">
      <h1 className="text-3xl font-bold underline">Hello world!</h1>
      <Button>Click me</Button>
      <Alert type="info">This is an alert</Alert>
    </div>
  );
}
