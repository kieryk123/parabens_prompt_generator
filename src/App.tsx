import { AppShell } from "@/components/layout";
import { PromptForm } from "@/components/form";
import { ResultsView } from "@/components/results";
import { HistoryPanel } from "@/components/history";
import { useDirtyState, useFormReadiness } from "@/hooks";

function App() {
  const { markPristine } = useDirtyState();
  const { requestFormReset } = useFormReadiness();

  const handleNewSet = () => {
    requestFormReset();
    markPristine();
  };

  return (
    <AppShell
      formSlot={<PromptForm />}
      resultsSlot={<ResultsView />}
      historySlot={<HistoryPanel />}
      onNewSet={handleNewSet}
    />
  );
}

export default App;
