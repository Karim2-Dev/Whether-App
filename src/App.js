import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

//MATERIAL UI COMPONENTS
import Container from "@mui/material/Container";

// Icons
import CloudIcon from "@mui/icons-material/Cloud";

// Hooks
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

// API
import axios from "axios";

// EXTERNALL LIBRARIES
import moment from "moment/moment";
import "moment/min/locales";
moment.locale("ar");
// Styles
const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});

let cancelAxios = null;

function App() {
  // States
  const { t, i18n } = useTranslation();
  const [wheatherData, setwheatherData] = useState({
    temp: null,
    tempMax: null,
    tempMin: null,
    description: "",
    icon: "",
  });
  const [date, setDate] = useState("");
  const [locale, setLocale] = useState("ar");

  // Handles
  const handleLanguageClick = () => {
    if (locale === "en") {
      setLocale("ar");
      moment.locale("ar");
      i18n.changeLanguage("ar");
      setDate(moment().format("dddd DD/MM/YYYY"));
    } else {
      setLocale("en");
      moment.locale("en");
      i18n.changeLanguage("en");
      setDate(moment().format("dddd DD/MM/YYYY"));
    }
  };
  const changeDir = () => {
    return locale === "ar" ? "rtl" : "ltr";
  };
  // Effects
  useEffect(() => {
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=30.033333&lon=31.233334&appid=5a47eb29417b9ae733dbb0f46827f8c6",
        {
          cancelToken: new axios.CancelToken((cancel) => {
            cancelAxios = cancel;
          }),
        }
      )
      .then(function (response) {
        // handle success
        const resTemp = Math.round(response.data.main.temp - 272.15);
        const resTempMax = Math.round(response.data.main.temp_max - 272.15);
        const resTempMin = Math.round(response.data.main.temp_min - 272.15);
        const resDescription = response.data.weather[0].description;
        const resIcon = response.data.weather[0].icon;
        console.log(response.data.weather[0].description);
        console.log(resIcon);
        setwheatherData({
          temp: resTemp,
          tempMax: resTempMax,
          tempMin: resTempMin,
          description: resDescription,
          icon: resIcon,
        });
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      })
      .finally(function () {
        // always executed
      });
    return () => {
      cancelAxios();
    };
  }, []);
  useEffect(() => {
    setDate(moment().format("dddd DD/MM/YYYY"));
    i18n.changeLanguage(locale);
  }, []);

  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm">
          {/* CONTENT CONTAINER */}
          <div
            style={{
              height: "100vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
            }}
          >
            {/* Card */}
            <div
              dir={changeDir()}
              style={{
                background: "rgb(28 52 91 /36%)",
                color: "white",
                padding: "10px",
                borderRadius: "15px",
                boxShadow: "0px 11px 1px rgba(0,0,0,0.05)",
                width: "100%",
              }}
            >
              {/* Content */}
              <div>
                {/* CITY & TIME */}
                <div
                  style={{
                    display: "flex",
                    direction: { changeDir },
                    alignItems: "end",
                    justifyContent: "start",
                  }}
                >
                  <Typography
                    variant="h2"
                    style={{ margin: "0px 20px", fontWeight: 600 }}
                  >
                    {t("cairo")}
                  </Typography>
                  <Typography variant="h5" style={{ marginRignt: "20px" }}>
                    {date}
                  </Typography>
                </div>
                {/*=== CITY & TIME ===*/}

                <hr />

                {/* CONTAINER OF DEGREE + CLOUD ICON */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                  }}
                >
                  {/* DEGREE & DESCRIPTION */}
                  <div>
                    {/* TEMP */}
                    <div style={{ display: "flex" }}>
                      <Typography
                        variant="h1"
                        style={{ textAlign: "right", fontWeight: "bold" }}
                      >
                        {t(wheatherData.temp)}°
                      </Typography>

                      <img
                        src={`https://openweathermap.org/img/wn/${wheatherData.icon}@2x.png`}
                        alt="Wheather Status"
                      />
                      {/*TODO: TEMP IMAGE */}
                    </div>
                    {/*==== TEMP ====*/}
                    <Typography
                      variant="h6"
                      style={{
                        textAlign: "right",
                        textTransform: "capitalize",
                        fontWeight: "bold",
                      }}
                    >
                      {t(wheatherData.description)}
                    </Typography>
                    {/* MIN & MAX */}
                    <div
                      style={{
                        display: "flex",
                        alignItem: "center",
                        justifyContent: "start",
                        gap: "10px",
                      }}
                    >
                      <h5>
                        {t("min")}: °{wheatherData.tempMin}
                      </h5>
                      <h5>|</h5>
                      <h5>
                        {t("max")}: °{wheatherData.tempMin}
                      </h5>
                    </div>
                  </div>
                  {/*=== DEGREE & DESCRIPTION ===*/}

                  <CloudIcon style={{ fontSize: "200px", color: "white" }} />
                </div>
              </div>
              {/*==== CONTAINER OF DEGREE + CLOUD ICON ====*/}

              {/*=== Content ===*/}
            </div>
            {/*=== Card ===*/}
            {/* TRANSLATION CONTAINER */}
            <div
              dir={changeDir()}
              style={{
                display: "flex",
                justifyContent: "end",
                width: "100%",
                marginTop: "20px",
              }}
            >
              <Button
                variant="text"
                sx={{ color: "white", textTransform: "capitalize" }}
                onClick={handleLanguageClick}
              >
                {locale === "en" ? "Arabic" : "انجليزي"}
              </Button>
            </div>
            {/*==== TRANSLATION CONTAINER ====*/}
          </div>
          {/* CONTENT CONTAINER */}
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
