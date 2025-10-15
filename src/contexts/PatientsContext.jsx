import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { fetchPatients } from "../api/patients";

const PatientsContext = createContext(null);

const initialState = {
  patients: [],
  loading: false,
  error: null,
  searchQuery: "",
  selectedPatient: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, patients: action.payload };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "SET_SEARCH":
      return { ...state, searchQuery: action.payload };
    case "SET_SELECTED":
      return { ...state, selectedPatient: action.payload };
    case "ADD_PATIENT":
      const newList = [action.payload, ...state.patients];
      // Persist to localStorage
      try {
        localStorage.setItem("jc_patients", JSON.stringify(newList));
      } catch (e) {}
      return { ...state, patients: newList };
    case "LOAD_FROM_STORAGE":
      return { ...state, patients: action.payload };
    default:
      return state;
  }
}

export function PatientsProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load persisted patients (local additions) if present
  useEffect(() => {
    const raw = localStorage.getItem("jc_patients");
    if (raw) {
      try {
        const list = JSON.parse(raw);
        dispatch({ type: "LOAD_FROM_STORAGE", payload: list });
      } catch (e) {
        // ignore parsing issues
      }
    }
    // Fetch remote patients (will overwrite only if not loaded from storage)
    async function load() {
      dispatch({ type: "FETCH_START" });
      try {
        const patients = await fetchPatients();
        // If we have persisted patients, merge them on top (persisted first)
        const persistedRaw = localStorage.getItem("jc_patients");
        if (persistedRaw) {
          try {
            const persisted = JSON.parse(persistedRaw);
            // avoid duplication by id
            const ids = new Set(persisted.map((p) => p.id));
            const merged = [
              ...persisted,
              ...patients.filter((p) => !ids.has(p.id)),
            ];
            dispatch({ type: "FETCH_SUCCESS", payload: merged });
          } catch {
            dispatch({ type: "FETCH_SUCCESS", payload: patients });
          }
        } else {
          dispatch({ type: "FETCH_SUCCESS", payload: patients });
        }
      } catch (err) {
        dispatch({
          type: "FETCH_ERROR",
          payload: err.message || "Unknown error",
        });
      }
    }
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return state.patients;
    return state.patients.filter((p) => p.name.toLowerCase().includes(q));
  }, [state.patients, state.searchQuery]);

  const setSearch = (q) => dispatch({ type: "SET_SEARCH", payload: q });
  const setSelected = (p) => dispatch({ type: "SET_SELECTED", payload: p });
  const addPatient = (p) => dispatch({ type: "ADD_PATIENT", payload: p });

  return (
    <PatientsContext.Provider
      value={{
        patients: state.patients,
        filtered,
        loading: state.loading,
        error: state.error,
        searchQuery: state.searchQuery,
        selectedPatient: state.selectedPatient,
        setSearch,
        setSelected,
        addPatient,
      }}
    >
      {children}
    </PatientsContext.Provider>
  );
}

export function usePatients() {
  const ctx = useContext(PatientsContext);
  if (!ctx) throw new Error("usePatients must be used inside PatientsProvider");
  return ctx;
}
