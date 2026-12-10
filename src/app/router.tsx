import { createBrowserRouter } from "react-router";
import { Layout } from "../components/layout/Layout";
import { NotFoundPage } from "../components/layout/NotFoundPage";
import { ListingDetailPage } from "../features/listings/ListingDetailPage";
import { ListingsPage } from "../features/listings/ListingsPage";
import { NewListingPage } from "../features/listings/NewListingPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <ListingsPage /> },
      // "new" antes que ":id": si no, React Router creería que "new" es el id de un anuncio
      { path: "listings/new", element: <NewListingPage /> },
      { path: "listings/:id", element: <ListingDetailPage /> },
      { path: "*", element: <NotFoundPage /> }, // siempre la última
    ],
  },
]);
