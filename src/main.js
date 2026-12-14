import "./styles/tokens.css";
import "./styles/base.css";
import { mountTasksPage } from "./pages/TasksPage";
import { requireElement } from "./utils/requireElement";

mountTasksPage(requireElement(document, "#app"));
