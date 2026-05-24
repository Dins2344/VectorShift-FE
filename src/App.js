import { PipelineToolbar } from './components/toolbar';
import { PipelineUI } from './pages/ui';
import { SubmitButton } from './components/submit';

function App() {
  return (
    <div className='flex flex-col h-screen overflow-hidden bg-base' >
      <PipelineToolbar  />
      <PipelineUI />
      <SubmitButton />
    </div>
  );
}

export default App;
