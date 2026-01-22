export default function App() {
  return (
    <div>
      <h1>Vite + Module Federation renderBuiltUrl Bug</h1>
      <p>This is a minimal reproduction of the bug where @module-federation/vite@1.9.5 is incompatible with RenderBuiltAssetUrl functions that expect the options parameter.</p>
      <p>Check the build output - the index.html will have an invalid src attribute like "src="[object Object]"" or throw a destructuring error.</p>
    </div>
  );
}
