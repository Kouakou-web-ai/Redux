import { ADD_TASK, EDIT_TASK, DELETE_TASK, TOGGLE_TASK, SET_FILTER } from "./actions";

const initialState = {
  tasks: [
    { id: 1, description: "Apprendre Redux", isDone: true },
    { id: 2, description: "Créer une app ToDo", isDone: false },
    { id: 3, description: "Maîtriser les hooks React", isDone: false },
  ],
  filter: "all",
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        tasks: [
          ...state.tasks,
          { id: Date.now(), description: action.payload, isDone: false },
        ],
      };
    case EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id
            ? { ...t, description: action.payload.description }
            : t
        ),
      };
    case DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
      };
    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload ? { ...t, isDone: !t.isDone } : t
        ),
      };
    case SET_FILTER:
      return { ...state, filter: action.payload };
    default:
      return state;
  }
};

export default reducer;