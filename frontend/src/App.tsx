import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Path from "./pages/Path";
import Cards from "./pages/Cards";
import Quiz from "./pages/Quiz";
import AccountPage from "./pages/Account";
import Kana from "./pages/Kana";
import Lesson from "./pages/Lesson";
import AdminLessons from "./pages/AdminLessons";
import UnitLessons from "./pages/UnitLessons";
import LanguageSelect from "./pages/LanguageSelect";
import { getLanguagePreference } from "./languagePreference";
import Vocabulary from "./pages/Vocabulary";
import AdminVocabulary from "./pages/AdminVocabulary";
import JlptLevelPath from "./pages/JlptLevelPath";
import JlptCategoryPath from "./pages/JlptCategoryPath";
import JlptContentLesson from "./pages/JlptContentLesson";
import AdminJlptContent from "./pages/AdminJlptContent";

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={getLanguagePreference()
          ? <Navigate to={`/${getLanguagePreference()}`} replace />
          : <LanguageSelect />}
      />
      <Route path="/:lang" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="path" element={<Path />} />
        <Route path="unit/:unitIndex" element={<UnitLessons />} />
        <Route path="kana/:script" element={<Kana />} />
        <Route path="lesson/:lessonId" element={<Lesson />} />
        <Route path="path/jlpt/:level" element={<JlptLevelPath />} />
        <Route path="path/jlpt/:level/section/:category" element={<JlptCategoryPath />} />
        <Route path="path/jlpt/:level/section/:category/lesson/:lessonId" element={<JlptContentLesson />} />
        <Route path="path/jlpt/:level/lesson/:lesson" element={<Vocabulary />} />
        <Route path="cards/:level" element={<Cards />} />
        <Route path="path/vocabulary" element={<Vocabulary />} />
        <Route path="vocabulary" element={<Vocabulary />} />
        <Route path="cards" element={<Cards />} />
        <Route path="quiz" element={<Quiz />} />
        <Route path="account" element={<AccountPage />} />
        <Route path="admin" element={<AdminLessons />} />
        <Route path="admin/vocabulary" element={<AdminVocabulary />} />
        <Route path="admin/jlpt-content" element={<AdminJlptContent />} />
        <Route path="*" element={<Home />} />
      </Route>
      <Route path="*" element={<Navigate to="/ja" replace />} />
    </Routes>
  );
}
