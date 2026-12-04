import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Path from "./pages/Path";
import Quiz from "./pages/Quiz";
import AccountPage from "./pages/Account";
import Kana from "./pages/Kana";
import Lesson from "./pages/Lesson";
import AdminLessons from "./pages/AdminLessons";
import UnitLessons from "./pages/UnitLessons";
import LanguageSelect from "./pages/LanguageSelect";
import { getLanguagePreference } from "./languagePreference";
import JlptLevelPath from "./pages/JlptLevelPath";
import JlptCategoryPath from "./pages/JlptCategoryPath";
import JlptContentLesson from "./pages/JlptContentLesson";
import AdminJlptContent from "./pages/AdminJlptContent";
import Vocabulary from "./pages/Vocabulary";
import Kanji from "./pages/Kanji";
import Translate from "./pages/Translate";
import JlptGames from "./pages/JlptGames";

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
        <Route path="path/jlpt/:level/kanji" element={<Kanji />} />
        <Route path="cards/:level" element={<Kanji />} />
        <Route path="cards" element={<Kanji />} />
        <Route path="path/jlpt/:level/section/:category" element={<JlptCategoryPath />} />
        <Route path="path/jlpt/:level/section/:category/lesson/:lessonId" element={<JlptContentLesson />} />
        <Route path="path/jlpt/:level/lesson/:lesson" element={<Vocabulary />} />
        <Route path="path/vocabulary" element={<Vocabulary />} />
        <Route path="vocabulary" element={<Vocabulary />} />
        <Route path="translate" element={<Translate />} />
        <Route path="quiz" element={<Quiz />} />
        <Route path="account" element={<AccountPage />} />
        <Route path="admin" element={<AdminLessons />} />
        <Route path="admin/jlpt-content" element={<AdminJlptContent />} />
        <Route path="path/jlpt/:level/games" element={<JlptGames />} />
        <Route path="*" element={<Home />} />
      </Route>
      <Route path="*" element={<Navigate to="/ja" replace />} />
    </Routes>
  );
}
