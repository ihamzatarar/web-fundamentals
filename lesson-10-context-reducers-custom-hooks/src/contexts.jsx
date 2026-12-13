import { createContext, useContext, useEffect, useReducer, useState } from "react"

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  return <UserContext value={{ user, logIn: setUser, logOut: () => setUser(null) }}>{children}</UserContext>
}

export function useCurrentUser() {
  return useContext(UserContext)
}

const dictionary = {
  en: { cars: "Cars", addCar: "Add car", logIn: "Log in as Ali", logOut: "Log out", hi: "Hi", make: "Make", switchTo: "العربية" },
  ar: { cars: "السيارات", addCar: "أضف سيارة", logIn: "سجّل الدخول كعلي", logOut: "تسجيل الخروج", hi: "مرحباً", make: "الشركة", switchTo: "English" },
}

const LangContext = createContext(null)

// one action changes two values together, which is where a reducer reads better than two useStates
function langReducer(state, action) {
  switch (action.type) {
    case "language_changed": {
      return { lang: action.lang, dir: action.lang === "ar" ? "rtl" : "ltr" }
    }
    default: {
      throw Error("Unknown action: " + action.type)
    }
  }
}

export function LangProvider({ children }) {
  const savedLang = localStorage.getItem("lang") ?? "en"
  const [state, dispatch] = useReducer(langReducer, { lang: savedLang, dir: savedLang === "ar" ? "rtl" : "ltr" })

  useEffect(() => {
    document.documentElement.lang = state.lang
    document.documentElement.dir = state.dir
    localStorage.setItem("lang", state.lang)
  }, [state.lang, state.dir])

  return <LangContext value={{ ...state, dispatch }}>{children}</LangContext>
}

export function useLang() {
  return useContext(LangContext)
}

export function useT() {
  const { lang } = useLang()
  return key => dictionary[lang][key]
}
