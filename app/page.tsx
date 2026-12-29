"use client";

import { useMemo, useState } from "react";

type FoodId = "makis" | "alitas" | "parrilla" | "pizza" | "takeaway";

interface OptionItem {
  id: string;
  label: string;
  subtitle?: string;
}

const NO_MESSAGES = [
  "¿Segura, Kass? El gatito está haciendo ojitos 🥺",
  "¿De verdad? Mira que te estoy invitando a comer...",
  "Error de dedo detectado, intenta con el otro botón 😏",
  "Podemos negociar con makis extra 😌",
  "No me hagas sacar al gato triste...",
  "¿Segura que quieres perderte mi increíble compañía? 👀",
  "Ya pues, no te hagas la difícil 😂",
  "Última oportunidad antes de que me ofenda (mentira, no puedo)",
];

const FOOD_OPTIONS: Array<OptionItem & { id: FoodId }> = [
  {
    id: "makis",
    label: "Makis 🍣",
    subtitle: "ya sabía que no te ibas a resistir",
  },
  {
    id: "alitas",
    label: "Alitas 🍗",
    subtitle: "para no tener miedo a mancharnos las manos",
  },
  {
    id: "parrilla",
    label: "Parrilla 🥩",
    subtitle: "un clásico que nunca falla",
  },
  {
    id: "pizza",
    label: "Pizza 🍕",
    subtitle: "para debatir si lleva piña o no",
  },
  {
    id: "takeaway",
    label: "Comida para llevar + peli 🥡",
    subtitle: "modo flojera premium",
  },
];

const PLAN_RESTAURANT_OPTIONS: OptionItem[] = [
  {
    id: "chill",
    label: "Un lugar chill para conversar y reírnos un rato 🍷",
  },
  {
    id: "hungry",
    label: "Ir con hambre y pedir como si no hubiera mañana 😋",
  },
  {
    id: "no-rush",
    label: "Llegar sin apuro y dejar que tú elijas el sitio ✨",
  },
];

const PLAN_MOVIE_OPTIONS: OptionItem[] = [
  {
    id: "comedy",
    label: "Una comedia para reírnos de todo 😂",
  },
  {
    id: "horror",
    label: "De terror (excusa para acercarte) 👻",
  },
  {
    id: "romance",
    label: "Una romántica para ponernos cursis 💕",
  },
  {
    id: "you-pick",
    label: "Tú eliges, confío en tu criterio (más o menos) 🎬",
  },
];

const AFTER_OPTIONS: OptionItem[] = [
  {
    id: "dessert",
    label: "Ir por postre o café (y robarnos un pedazo) 🍰",
  },
  {
    id: "walk",
    label: "Caminar haciéndonos los interesantes bajo la luna 🌙",
  },
  {
    id: "music",
    label: "Escuchar música y pelear por quién tiene mejor gusto 🎶",
  },
  {
    id: "talk-more",
    label: "Despedirnos, pero quedarnos hablando una hora más 😏",
  },
  {
    id: "rematch",
    label: "Planear la revancha para la siguiente cita 💜",
  },
];

const STEP_IMAGES = {
  0: "/memes/gatito0.png",
  1: "/memes/gatito1.png",
  2: "/memes/gatito2.png",
  3: "/memes/gatito3.png",
  4: "/memes/gatito4.png",
  5: "/memes/gatito5.png",
  6: "/memes/gatito6.png",
} as const;

const NO_CAT_IMAGES = [
  "/memes/gatito1.png",
  "/memes/1.png",
  "/memes/2.png",
  "/memes/3.jpg",
  "/memes/4.png",
  "/memes/5.png",
  "/memes/gatito7.png",
  "/memes/gatito0.png",
];

// Posiciones seguras en porcentaje dentro de la tarjeta (sin scroll ni desbordamiento)
const SAFE_NO_SPOTS = [
  { top: 14, left: 62, rotate: 6 },
  { top: 16, left: 8, rotate: -7 },
  { top: 34, left: 66, rotate: 8 },
  { top: 38, left: 6, rotate: -5 },
  { top: 56, left: 64, rotate: -8 },
  { top: 72, left: 10, rotate: 7 },
  { top: 74, left: 58, rotate: -6 },
];

function formatDateSpanish(isoDate: string): string {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat("es-PE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(dateObj);
}

export default function HomePage() {
  const [step, setStep] = useState<number>(0);

  // Paso 1: Confirmación
  const [noAttempts, setNoAttempts] = useState<number>(0);
  const [noSpot, setNoSpot] = useState<{
    top: number;
    left: number;
    rotate: number;
  } | null>(null);

  // Paso 2: Fecha y Hora
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");

  // Paso 3: Comida
  const [selectedFood, setSelectedFood] = useState<FoodId | "">("");

  // Paso 4: Plan dinámico
  const [selectedPlan, setSelectedPlan] = useState<string>("");

  // Paso 5: Después de la cita
  const [selectedAfter, setSelectedAfter] = useState<string>("");

  // Paso 6: Confirmación final
  const [confirmed, setConfirmed] = useState<boolean>(false);

  const isTakeaway = selectedFood === "takeaway";

  const selectedFoodObj = useMemo(
    () => FOOD_OPTIONS.find((item) => item.id === selectedFood),
    [selectedFood]
  );

  const planOptions = isTakeaway ? PLAN_MOVIE_OPTIONS : PLAN_RESTAURANT_OPTIONS;

  const selectedPlanObj = useMemo(
    () => planOptions.find((item) => item.id === selectedPlan),
    [planOptions, selectedPlan]
  );

  const selectedAfterObj = useMemo(
    () => AFTER_OPTIONS.find((item) => item.id === selectedAfter),
    [selectedAfter]
  );

  const formattedDate = useMemo(
    () => formatDateSpanish(selectedDate),
    [selectedDate]
  );

  const whatsappUrl = useMemo(() => {
    const message = [
      "¡Hola! Acepto la cita y pagar todo 😄 (pdta. prometo no dejarte plantado 😅) 💜",
      "",
      "Este es nuestro plan oficial:",
      `📅 Fecha: ${formattedDate}`,
      `🕘 Hora: ${selectedTime}`,
      `🍽️ Comida: ${selectedFoodObj?.label ?? ""}`,
      `✨ Plan: ${selectedPlanObj?.label ?? ""}`,
      `🌙 Después: ${selectedAfterObj?.label ?? ""}`,
      "",
      "Llega puntual o te toca pagar el postre también 😌",
    ].join("\n");

    return `https://wa.me/51924112585?text=${encodeURIComponent(message)}`;
  }, [
    formattedDate,
    selectedTime,
    selectedFoodObj,
    selectedPlanObj,
    selectedAfterObj,
  ]);

  const handleSelectFood = (foodId: FoodId) => {
    const wasTakeaway = selectedFood === "takeaway";
    const nowTakeaway = foodId === "takeaway";
    if (wasTakeaway !== nowTakeaway) {
      setSelectedPlan("");
    }
    setSelectedFood(foodId);
  };

  const handleNoClick = () => {
    if (noAttempts >= 8) return;

    const nextAttempts = noAttempts + 1;
    setNoAttempts(nextAttempts);

    if (nextAttempts < 8) {
      const spot = SAFE_NO_SPOTS[(nextAttempts - 1) % SAFE_NO_SPOTS.length];
      setNoSpot(spot);
    } else {
      setNoSpot(null);
    }
  };

  const step1Image =
    noAttempts === 0
      ? STEP_IMAGES[1]
      : NO_CAT_IMAGES[Math.min(noAttempts - 1, NO_CAT_IMAGES.length - 1)];

  const canAdvanceFromStep2 = Boolean(selectedDate && selectedTime);
  const canAdvanceFromStep3 = Boolean(selectedFood);
  const canAdvanceFromStep4 = Boolean(selectedPlan);
  const canAdvanceFromStep5 = Boolean(selectedAfter);

  const progressPercent = step >= 1 ? (step / 6) * 100 : 0;

  return (
    <main className="mx-auto flex h-[100dvh] w-full max-w-[430px] flex-col overflow-hidden px-3 py-3 sm:px-4 sm:py-4">
      {/* Barra de progreso (Pasos 1 a 6) */}
      {step >= 1 && (
        <header className="mb-2.5 shrink-0">
          <div className="mb-1.5 flex items-center justify-between text-[14px] font-semibold text-purple-700">
            <span>{step} de 6</span>
            <span>Kass 💜</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-purple-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </header>
      )}

      {/* Contenido principal de cada paso ajustado a la altura disponible */}
      <section
        key={step}
        className="animate-fade-slide relative flex min-h-0 flex-1 flex-col justify-between overflow-hidden rounded-3xl border border-purple-100 bg-white/90 p-4 shadow-lg shadow-purple-200/40 backdrop-blur-sm"
      >
        {/* PASO 0: INICIO */}
        {step === 0 && (
          <>
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <div className="animate-float-soft mb-5 overflow-hidden rounded-3xl border-4 border-purple-100 bg-purple-50 shadow-md">
                <img
                  src={STEP_IMAGES[0]}
                  alt="Gatito tierno esperando respuesta"
                  className="h-52 w-52 object-cover sm:h-56 sm:w-56"
                />
              </div>

              <h1 className="mb-3 text-[28px] font-extrabold leading-tight text-purple-900">
                Kass, ¿saldrías conmigo?
              </h1>

              <p className="mb-5 text-[16px] leading-snug text-slate-600">
                Preparé una pequeña aventura para hacerte una invitación
                importante... (y cero presiones, o bueno, un poquito).
              </p>

              <div className="w-full rounded-2xl border border-pink-200 bg-pink-50/80 px-4 py-3 text-center">
                <p className="text-[15px] font-bold text-pink-700">
                  Antes de responder... ¡responde esto primero! 🥺
                </p>
                <p className="mt-1 text-[15px] text-pink-900">
                  Ya no me vas a dejar plantado, ¿verdad?
                </p>
              </div>
            </div>

            <div className="mt-4 shrink-0">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[52px] w-full rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3 text-[17px] font-bold text-white shadow-md shadow-purple-300/60 transition active:scale-[0.98]"
              >
                Iniciar
              </button>
            </div>
          </>
        )}

        {/* PASO 1: CONFIRMACIÓN */}
        {step === 1 && (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 text-center">
            <div className="overflow-hidden rounded-3xl border-4 border-purple-100 bg-purple-50 shadow-md transition-all duration-300">
              <img
                src={step1Image}
                alt="Gatito reaccionando a tu respuesta"
                className={`object-cover transition-all duration-300 ${noAttempts >= 5
                    ? "h-52 w-52"
                    : noAttempts >= 2
                      ? "h-44 w-44"
                      : "h-36 w-36"
                  }`}
              />
            </div>

            <div>
              <h2 className="mb-2 text-[25px] font-extrabold leading-snug text-purple-900">
                Kass, ¿aceptarías tener una cita conmigo?
              </h2>

              <p className="min-h-[48px] text-[16px] font-medium text-pink-700">
                {noAttempts > 0
                  ? NO_MESSAGES[Math.min(noAttempts - 1, NO_MESSAGES.length - 1)]
                  : "Elige sabiamente... el gatito está mirando 👀"}
              </p>
            </div>

            <div className="flex w-full flex-col items-center gap-3 pt-1">
              <div className="flex w-full flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  style={{
                    transform: `scale(${Math.min(1.36, 1 + noAttempts * 0.065)})`,
                  }}
                  className="z-10 min-h-[52px] min-w-[144px] max-w-[92%] rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 px-5 py-3 text-[16px] font-bold text-white shadow-md shadow-purple-300/50 transition-all duration-300 active:scale-95"
                >
                  Sí, me encantaría 💜
                </button>

                {noAttempts === 0 && (
                  <button
                    type="button"
                    onClick={handleNoClick}
                    className="min-h-[52px] min-w-[144px] rounded-2xl border-2 border-purple-200 bg-purple-50 px-5 py-3 text-[16px] font-bold text-purple-700 transition active:scale-95"
                  >
                    NO
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setNoAttempts(0);
                  setNoSpot(null);
                  setStep(0);
                }}
                className="mt-2 min-h-[40px] w-full rounded-xl text-[14px] font-semibold text-slate-500"
              >
                Volver
              </button>
            </div>

            {noAttempts > 0 && noAttempts < 8 && noSpot && (
              <button
                type="button"
                onClick={handleNoClick}
                style={{
                  position: "absolute",
                  top: `${noSpot.top}%`,
                  left: `${noSpot.left}%`,
                  transform: `rotate(${noSpot.rotate}deg) scale(${Math.max(
                    0.75,
                    1 - noAttempts * 0.035
                  )})`,
                }}
                className="z-30 min-h-[44px] min-w-[92px] rounded-2xl border-2 border-purple-300 bg-white px-4 py-2 text-[15px] font-bold text-purple-700 shadow-lg shadow-purple-200/80 transition-all duration-200 active:scale-95"
              >
                NO
              </button>
            )}
          </div>
        )}

        {/* PASO 2: FECHA Y HORA */}
        {step === 2 && (
          <>
            <div className="flex flex-1 flex-col justify-center">
              <div className="mb-4 flex justify-center">
                <img
                  src={STEP_IMAGES[2]}
                  alt="Gatito con calendario"
                  className="h-28 w-28 rounded-2xl border-2 border-purple-100 object-cover"
                />
              </div>

              <h2 className="mb-5 text-center text-[24px] font-extrabold leading-snug text-purple-900">
                ¿Cuándo te gustaría que tengamos nuestra cita?
              </h2>

              <div className="space-y-3.5">
                <label className="block rounded-2xl border-2 border-purple-100 bg-purple-50/50 p-4">
                  <span className="mb-2 block text-[15px] font-bold text-purple-800">
                    Fecha
                  </span>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full rounded-xl border border-purple-200 bg-white px-4 py-3 text-[16px] font-medium text-slate-800 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
                  />
                </label>

                <label className="block rounded-2xl border-2 border-pink-100 bg-pink-50/50 p-4">
                  <span className="mb-2 block text-[15px] font-bold text-pink-800">
                    Hora
                  </span>
                  <input
                    type="time"
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full rounded-xl border border-pink-200 bg-white px-4 py-3 text-[16px] font-medium text-slate-800 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
                  />
                </label>
              </div>
            </div>

            <div className="mt-3 flex shrink-0 flex-col gap-1.5">
              <button
                type="button"
                disabled={!canAdvanceFromStep2}
                onClick={() => setStep(3)}
                className="min-h-[50px] w-full rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-2.5 text-[16px] font-bold text-white shadow-md transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Siguiente
              </button>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[38px] w-full rounded-xl text-[14px] font-semibold text-slate-500"
              >
                Volver
              </button>
            </div>
          </>
        )}

        {/* PASO 3: COMIDA */}
        {step === 3 && (
          <>
            <div className="flex min-h-0 flex-1 flex-col justify-center">
              <div className="mb-2.5 flex justify-center">
                <img
                  src={STEP_IMAGES[3]}
                  alt="Gatito pensando en comida"
                  className="h-24 w-24 rounded-2xl border-2 border-purple-100 object-cover"
                />
              </div>

              <h2 className="mb-3 text-center text-[22px] font-extrabold leading-tight text-purple-900">
                Siempre quieres ir por makis 😄
                <br />
                ¿O si quieres probamos otra cosa?
              </h2>

              <div className="flex flex-col gap-2">
                {FOOD_OPTIONS.map((option) => {
                  const active = selectedFood === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleSelectFood(option.id)}
                      className={`min-h-[50px] w-full rounded-2xl border-2 px-4 py-2.5 text-left transition active:scale-[0.99] ${active
                          ? "border-purple-500 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-950 shadow-sm"
                          : "border-purple-100 bg-white text-slate-800"
                        }`}
                    >
                      <span className="block text-[15px] font-bold leading-tight">
                        {option.label}
                      </span>
                      {option.subtitle && (
                        <span className="mt-0.5 block text-[13.5px] leading-tight text-slate-500">
                          {option.subtitle}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="mt-2.5 text-center text-[13.5px] italic leading-tight text-purple-700/80">
                Igual sabemos que en el fondo estás pensando en makis, pero
                finjo que te dejo elegir.
              </p>
            </div>

            <div className="mt-3 flex shrink-0 flex-col gap-1.5">
              <button
                type="button"
                disabled={!canAdvanceFromStep3}
                onClick={() => setStep(4)}
                className="min-h-[48px] w-full rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-2.5 text-[16px] font-bold text-white shadow-md transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Siguiente
              </button>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[38px] w-full rounded-xl text-[14px] font-semibold text-slate-500"
              >
                Volver
              </button>
            </div>
          </>
        )}

        {/* PASO 4: PLAN DINÁMICO */}
        {step === 4 && (
          <>
            <div className="flex flex-1 flex-col justify-center">
              <div className="mb-3.5 flex justify-center">
                <img
                  src={STEP_IMAGES[4]}
                  alt="Gatito emocionado con el plan"
                  className="h-28 w-28 rounded-2xl border-2 border-purple-100 object-cover"
                />
              </div>

              <h2 className="mb-4 text-center text-[23px] font-extrabold leading-snug text-purple-900">
                {isTakeaway
                  ? "¡Planazo! Ya que vamos en modo peli... ¿qué vemos?"
                  : "¡Excelente elección! ¿Cómo prefieres la previa o el ambiente?"}
              </h2>

              <div className="flex flex-col gap-3">
                {planOptions.map((option) => {
                  const active = selectedPlan === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedPlan(option.id)}
                      className={`min-h-[54px] w-full rounded-2xl border-2 px-4 py-3 text-left text-[15px] font-semibold leading-snug transition active:scale-[0.99] ${active
                          ? "border-purple-500 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-950 shadow-sm"
                          : "border-purple-100 bg-white text-slate-800"
                        }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 flex shrink-0 flex-col gap-1.5">
              <button
                type="button"
                disabled={!canAdvanceFromStep4}
                onClick={() => setStep(5)}
                className="min-h-[50px] w-full rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-2.5 text-[16px] font-bold text-white shadow-md transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Siguiente
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="min-h-[38px] w-full rounded-xl text-[14px] font-semibold text-slate-500"
              >
                Volver
              </button>
            </div>
          </>
        )}

        {/* PASO 5: DESPUÉS DE LA CITA */}
        {step === 5 && (
          <>
            <div className="flex min-h-0 flex-1 flex-col justify-center">
              <div className="mb-3 flex justify-center">
                <img
                  src={STEP_IMAGES[5]}
                  alt="Gatito curioso"
                  className="h-24 w-24 rounded-2xl border-2 border-purple-100 object-cover"
                />
              </div>

              <h2 className="mb-3.5 text-center text-[22px] font-extrabold leading-tight text-purple-900">
                Y si la cita sale demasiado bien... ¿qué hacemos después? 👀
              </h2>

              <div className="flex flex-col gap-2.5">
                {AFTER_OPTIONS.map((option) => {
                  const active = selectedAfter === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedAfter(option.id)}
                      className={`min-h-[50px] w-full rounded-2xl border-2 px-4 py-2.5 text-left text-[15px] font-semibold leading-snug transition active:scale-[0.99] ${active
                          ? "border-purple-500 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-950 shadow-sm"
                          : "border-purple-100 bg-white text-slate-800"
                        }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 flex shrink-0 flex-col gap-1.5">
              <button
                type="button"
                disabled={!canAdvanceFromStep5}
                onClick={() => setStep(6)}
                className="min-h-[48px] w-full rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-2.5 text-[16px] font-bold text-white shadow-md transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Ver resumen
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="min-h-[38px] w-full rounded-xl text-[14px] font-semibold text-slate-500"
              >
                Volver
              </button>
            </div>
          </>
        )}

        {/* PASO 6: RESUMEN Y WHATSAPP */}
        {step === 6 && (
          <>
            <div className="flex min-h-0 flex-1 flex-col justify-center">
              <div className="mb-2 flex justify-center">
                <img
                  src={STEP_IMAGES[6]}
                  alt="Gatito celebrando la cita"
                  className="h-20 w-20 rounded-2xl border-2 border-purple-100 object-cover"
                />
              </div>

              <h2 className="mb-3 text-center text-[22px] font-extrabold leading-tight text-purple-900">
                Nuestro plan para la cita 💜
              </h2>

              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <SummaryCard label="Fecha" value={formattedDate} />
                  <SummaryCard label="Hora" value={selectedTime} />
                </div>
                <SummaryCard
                  label="Comida"
                  value={selectedFoodObj?.label ?? ""}
                />
                <SummaryCard
                  label={isTakeaway ? "Película" : "Plan"}
                  value={selectedPlanObj?.label ?? ""}
                />
                <SummaryCard
                  label="Después de la cita"
                  value={selectedAfterObj?.label ?? ""}
                />
              </div>

              <p className="mt-3 text-center text-[14px] font-medium leading-snug text-purple-800">
                Kass, oficialmente tienes una cita. Revisa todo antes de que sea
                tarde para arrepentirse 😏
              </p>

              <label className="mt-3 flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-2xl border-2 border-emerald-200 bg-emerald-50/70 px-3.5 py-2">
                <input
                  type="checkbox"
                  checked={confirmed}
                  onChange={(e) => setConfirmed(e.target.checked)}
                  className="h-5 w-5 rounded accent-emerald-600"
                />
                <span className="text-[14px] font-bold text-emerald-900">
                  Confirmar (y prometo llegar a la hora)
                </span>
              </label>
            </div>

            <div className="mt-3 flex shrink-0 flex-col gap-1.5">
              {confirmed ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[50px] w-full items-center justify-center rounded-2xl bg-emerald-500 px-6 py-2.5 text-center text-[16px] font-bold text-white shadow-md shadow-emerald-200 transition active:scale-[0.98]"
                >
                  Confirmar por WhatsApp
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="min-h-[50px] w-full cursor-not-allowed rounded-2xl bg-emerald-300 px-6 py-2.5 text-[16px] font-bold text-white/90"
                >
                  Confirmar por WhatsApp
                </button>
              )}

              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[40px] w-full rounded-xl border border-purple-200 bg-purple-50 text-[14px] font-semibold text-purple-700"
              >
                Cambiar alguna respuesta
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-purple-100 bg-purple-50/60 px-3.5 py-2">
      <p className="text-[12px] font-bold uppercase tracking-wide text-purple-700">
        {label}
      </p>
      <p className="text-[14px] font-medium leading-snug text-slate-800">
        {value}
      </p>
    </div>
  );
}