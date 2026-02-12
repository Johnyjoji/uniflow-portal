import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Alerts from "@/pages/Alerts";
import PaymentRequests from "@/pages/PaymentRequests";
import UpdateContact from "@/pages/UpdateContact";
import HomeReports from "@/pages/HomeReports";
import MyProfile from "@/pages/MyProfile";
import ExamRegistration from "@/pages/ExamRegistration";
import MyFees from "@/pages/MyFees";
import MyCertificates from "@/pages/MyCertificates";
import Examinations from "@/pages/Examinations";
import Eligibility from "@/pages/Eligibility";
import ProjectWork from "@/pages/ProjectWork";
import FirstChanceCertificate from "@/pages/FirstChanceCertificate";
import ExamReports from "@/pages/ExamReports";
import SemesterGradeCard from "@/pages/SemesterGradeCard";
import PendingResults from "@/pages/PendingResults";
import GradeChangeRequest from "@/pages/GradeChangeRequest";
import LowPassGrade from "@/pages/LowPassGrade";
import ResultReports from "@/pages/ResultReports";
import MyTickets from "@/pages/MyTickets";
import CreateTicket from "@/pages/CreateTicket";
import GrievanceReports from "@/pages/GrievanceReports";
import ListForms from "@/pages/ListForms";
import FormsReports from "@/pages/FormsReports";
import SurakshaProfile from "@/pages/SurakshaProfile";
import SurakshaClaims from "@/pages/SurakshaClaims";
import SurakshaReports from "@/pages/SurakshaReports";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/payment-requests" element={<PaymentRequests />} />
            <Route path="/update-contact" element={<UpdateContact />} />
            <Route path="/home-reports" element={<HomeReports />} />
            <Route path="/my-profile" element={<MyProfile />} />
            <Route path="/exam-registration" element={<ExamRegistration />} />
            <Route path="/my-fees" element={<MyFees />} />
            <Route path="/my-certificates" element={<MyCertificates />} />
            <Route path="/examinations" element={<Examinations />} />
            <Route path="/eligibility" element={<Eligibility />} />
            <Route path="/project-work" element={<ProjectWork />} />
            <Route path="/first-chance-certificate" element={<FirstChanceCertificate />} />
            <Route path="/exam-reports" element={<ExamReports />} />
            <Route path="/semester-grade-card" element={<SemesterGradeCard />} />
            <Route path="/pending-results" element={<PendingResults />} />
            <Route path="/grade-change-request" element={<GradeChangeRequest />} />
            <Route path="/low-pass-grade" element={<LowPassGrade />} />
            <Route path="/result-reports" element={<ResultReports />} />
            <Route path="/my-tickets" element={<MyTickets />} />
            <Route path="/create-ticket" element={<CreateTicket />} />
            <Route path="/grievance-reports" element={<GrievanceReports />} />
            <Route path="/list-forms" element={<ListForms />} />
            <Route path="/forms-reports" element={<FormsReports />} />
            <Route path="/suraksha-profile" element={<SurakshaProfile />} />
            <Route path="/suraksha-claims" element={<SurakshaClaims />} />
            <Route path="/suraksha-reports" element={<SurakshaReports />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
