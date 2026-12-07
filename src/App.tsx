import { Route, Routes } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "./components/Card";
import { useT } from "./lib/i18n";

function HomePage() {
  const t = useT();
  return (
    <main className="p-6">
      <Card>
        <CardHeader>
          <CardTitle className="type-heading-lg text-content-primary">{t("Laboratory")}</CardTitle>
        </CardHeader>
        <CardContent className="type-body-md text-content-secondary">
          {t("The app is running.")}
        </CardContent>
      </Card>
    </main>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  );
}
