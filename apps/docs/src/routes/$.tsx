import { createFileRoute } from "@tanstack/react-router";

// Not a `notFoundComponent`: 404.html is built from this route, and React would report that the
// page in the browser does not match it.
export const Route = createFileRoute("/$")({
  component: NotFound,
  staticData: {
    title: "Not found",
  },
});

function NotFound() {
  return (
    <div className="p-10 text-center space-y-4">
      <h2 className="text-3xl font-bold">404 - Not Found</h2>
      <p>The page you are looking for does not exist.</p>
    </div>
  );
}
