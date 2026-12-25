import { lazy } from "react";
import { createBrowserRouter } from "react-router";
import { Suspense } from "react";
const Error = lazy(() => import("../../Error/Error"));
import Root from "../../Layouts/Root/Root";
import Home from "../../Pages/Home/Home";
const Products = lazy(() => import("../../Pages/Products/Products"));
const Login = lazy(() => import("../../Pages/Login/Login"));
const Register = lazy(() => import("../../Pages/Register/Register"));
import PrivateRoutes from "../Private/PrivateRoutes";
import DashboardLayout from "../../Layouts/Deshbord/DashboardLayout";
const Products_Details_Page = lazy(() => import("../../Pages/Products_Details/Products_Details_Page"));
const My_Profile = lazy(() => import("../../Pages/My_Profile/My_Profile"));
const My_Products = lazy(() => import("../../Pages/My_products/My_Products"));
const Add_Products = lazy(() => import("../../Pages/Add_Products/Add_Products"));
const ReviewQueue = lazy(() => import("../../Pages/Review/ReviewQueue"));
const MangeCoupon = lazy(() => import("../../Pages/ManageCoupon/MangeCoupon"));
const MangeUser = lazy(() => import("../../Pages/ManageUser/MangeUser"));
const Statistics = lazy(() => import("../../Pages/statisticis/Statistics"));
const ReportedContent = lazy(() => import("../../Pages/Report/ReportedContent"));
const ReportDetails = lazy(() => import("../../Pages/ReportDetails/ReportDetails"));
const ProductReviewSection = lazy(() => import("../../Utils/ProductReviewSection/ProductReviewSection"));
const ReviewDetails = lazy(() => import("../../Pages/ReviewDetails/ReviewDetails"));
const MarkAddDetails = lazy(() => import("../../Pages/MarkAddDetails/MarkAddDetails"));
const Guide = lazy(() => import("../../Pages/Guide"));
import Contact from "../../Pages/Contact";
const Blog = lazy(() => import("../../Pages/Blog"));
const DashboardProfile = lazy(() => import("../../Pages/DashboardHome/DashboardProfile"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <Suspense fallback={<p>Loading...</p>}><Error /></Suspense>,
    children: [
      {
        index: true,
        path: "/",
        element: <Home />,
      },

      {
        path: "products",
        element: <Products></Products>,
      },
      {
        path: "login",
        element: <Login> </Login>,
      },
      {
        path: "register",
        element: <Register> </Register>,
      },
      {
        path: "/products/:id",
        element: (
          <PrivateRoutes>
            <Products_Details_Page></Products_Details_Page>
          </PrivateRoutes>
        ),
      },
      {
        path: "/products/review",
        element: (
          <PrivateRoutes>
            <ProductReviewSection></ProductReviewSection>
          </PrivateRoutes>
        ),
      },
      {
        path: "/guide",
        element: (
        
            <Guide></Guide>
          
        ),
      },
      {
        path: "/contact",
        element: (
          
            <Contact></Contact>
          
        ),
      },
      {
        path: "/blog",
        element: (
          
            <Blog></Blog>
          
        ),
      },
    ],
  },

  {
    path: "/dashboard",
    element: (
      <PrivateRoutes>
        {" "}
        <DashboardLayout></DashboardLayout>{" "}
      </PrivateRoutes>
    ),
    errorElement: <Suspense fallback={<p>Loading...</p>}><Error /></Suspense>,

    children: [
      {
        index: true,
        path: "/dashboard/profile",
        element: (
          <PrivateRoutes>
            {" "}
            <My_Profile></My_Profile>{" "}
          </PrivateRoutes>
        ),
      },
      {
        path: "/dashboard/myProducts",
        element: (
          <PrivateRoutes>
            <My_Products></My_Products>{" "}
          </PrivateRoutes>
        ),
      },
      {
        path: "/dashboard/addProduct",
        element: (
          <PrivateRoutes>
            {" "}
            <Add_Products></Add_Products>{" "}
          </PrivateRoutes>
        ),
      },
      {
        path: "/dashboard/reviewQueue",
        element: (
          <PrivateRoutes>
            {" "}
            <ReviewQueue></ReviewQueue>{" "}
          </PrivateRoutes>
        ),
      },
      {
        path: "/dashboard/reportedContents",
        element: (
          <PrivateRoutes>
            {" "}
            <ReportedContent></ReportedContent>{" "}
          </PrivateRoutes>
        ),
      },
      {
        path: "/dashboard/statistics",
        element: (
          <PrivateRoutes>
            {" "}
            <Statistics></Statistics>{" "}
          </PrivateRoutes>
        ),
      },
      {
        path: "/dashboard/manageUsers",
        element: (
          <PrivateRoutes>
            {" "}
            <MangeUser></MangeUser>{" "}
          </PrivateRoutes>
        ),
      },
      {
        path: "/dashboard/dashboardProfile",
        element: (
          <PrivateRoutes>
            {" "}
            <DashboardProfile></DashboardProfile>{" "}
          </PrivateRoutes>
        ),
      },
      {
        path: "/dashboard/manageCoupons",
        element: (
          <PrivateRoutes>
            {" "}
            <MangeCoupon></MangeCoupon>{" "}
          </PrivateRoutes>
        ),
      },
      {
        path: "/dashboard/reportDetails/:id",
        element: (
          <PrivateRoutes>
            {" "}
            <ReportDetails></ReportDetails>{" "}
          </PrivateRoutes>
        ),
      },
      {
        path: "/dashboard/product_details/:id",
        element: (
          <PrivateRoutes>
            {" "}
            <ReviewDetails></ReviewDetails>{" "}
          </PrivateRoutes>
        ),
      },
      {
        path: "/dashboard/products/:id",
        element: (
          <PrivateRoutes>
            {" "}
            <MarkAddDetails></MarkAddDetails>{" "}
          </PrivateRoutes>
        ),
      },
      
      
    ],
  },
]);
