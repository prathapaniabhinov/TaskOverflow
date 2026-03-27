import React from "react";
import { Typography, Button, Chip, Box, useTheme } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import StarIcon from "@mui/icons-material/Star";

const plans = [
  {
    name: "Free",
    nameColor: "#0ea5e9", // Sky 500
    price: 0,
    amount_paise: 0,
    glowColorLight: "rgba(14, 165, 233, 0.15)",
    glowColorDark: "rgba(14, 165, 233, 0.4)",
    borderColorLight: "rgba(14, 165, 233, 0.2)",
    borderColorDark: "rgba(14, 165, 233, 0.3)",
    btnBg: "linear-gradient(135deg, #0284c7, #0ea5e9)",
    popular: false,
    stars: 5,
    features: [
      "Basic task management",
      "Access core features",
      "Up to 5 projects",
    ],
  },
  {
    name: "Pro",
    nameColor: "#8b5cf6", // Violet 500
    price: 199,
    amount_paise: 19900,
    glowColorLight: "rgba(139, 92, 246, 0.15)",
    glowColorDark: "rgba(139, 92, 246, 0.4)",
    borderColorLight: "rgba(139, 92, 246, 0.2)",
    borderColorDark: "rgba(139, 92, 246, 0.3)",
    btnBg: "linear-gradient(135deg, #7c3aed, #8b5cf6)",
    popular: false,
    features: [
      "Unlimited projects",
      "Teams collaboration",
      "Advanced reporting",
      "Priority support",
    ],
  },
  {
    name: "Pro AI",
    nameColor: "#d946ef", // Fuchsia 500
    price: 499,
    amount_paise: 49900,
    glowColorLight: "rgba(217, 70, 239, 0.2)",
    glowColorDark: "rgba(217, 70, 239, 0.5)",
    borderColorLight: "rgba(217, 70, 239, 0.3)",
    borderColorDark: "rgba(217, 70, 239, 0.4)",
    btnBg: "linear-gradient(135deg, #c026d3, #d946ef)",
    popular: true,
    features: [
      "AI task generation",
      "Smart analytics",
      "Enhanced automations",
      "Priority support",
    ],
  },
  {
    name: "Business",
    nameColor: "#ef4444", // Red 500
    price: 999,
    amount_paise: 99900,
    glowColorLight: "rgba(239, 68, 68, 0.15)",
    glowColorDark: "rgba(239, 68, 68, 0.4)",
    borderColorLight: "rgba(239, 68, 68, 0.2)",
    borderColorDark: "rgba(239, 68, 68, 0.3)",
    btnBg: "linear-gradient(135deg, #dc2626, #ef4444)",
    popular: false,
    features: [
      "All Pro AI features",
      "Custom workflows",
      "Enhanced security",
      "Dedicated account manager",
    ],
  },
];

export default function Pricing() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const handlePay = (plan) => {
    if (plan.price === 0) {
      alert("🎉 You are already using the Free plan!");
      return;
    }

    // Check if Razorpay SDK is loaded
    if (!window.Razorpay) {
      console.error("Razorpay SDK not loaded. Please check your internet connection and ensure the script is included in index.html.");
      alert("❌ Razorpay system is currently unavailable. Please refresh the page or try again later.");
      return;
    }

    try {
      const options = {
        key: "rzp_test_SWCJSQfkjkSs8Z",
        amount: plan.amount_paise,
        currency: "INR",
        name: "EasyTask",
        description: `${plan.name} Plan — ₹${plan.price}/month`,
        image: "/images/logo.png",
        handler: function (response) {
          alert(`✅ Payment Successful!\nPlan: ${plan.name}\nPayment ID: ${response.razorpay_payment_id}`);
        },
        modal: {
          ondismiss: function () {
            console.log("Checkout modal closed");
          },
        },
        prefill: {
          name: "User",
          email: "user@example.com",
          contact: "9999999999",
        },
        theme: { color: plan.nameColor },
      };

      const rzp = new window.Razorpay(options);

      rzp.on('payment.failed', function (response) {
        console.error("Payment failed:", response.error);
        alert(`❌ Payment Failed: ${response.error.description}`);
      });

      rzp.open();
    } catch (error) {
      console.error("Error initializing Razorpay:", error);
      alert("❌ There was an error starting the payment process. Please try again.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        padding: "60px 20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        // Soft background tint for aesthetic contrast
        background: isDark
          ? "radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.05), transparent 50%)"
          : "radial-gradient(circle at 50% 0%, rgba(14, 165, 233, 0.05), transparent 50%)",
        transition: "background 0.3s ease",
      }}
    >
      <Typography
        variant="h4"
        fontWeight={800}
        sx={{
          color: "text.primary",
          mb: 1,
          textAlign: "center",
          letterSpacing: "-0.02em",
        }}
      >
        Flexible Plans for Everyone
      </Typography>
      <Typography
        variant="body1"
        sx={{ color: "text.secondary", mb: 6, textAlign: "center", maxWidth: 500 }}
      >
        Choose a plan that fits your work style. From personal projects to team management.
      </Typography>

      <div className="container">
        <div className="row g-4 justify-content-center">
          {plans.map((plan) => (
            <div className="col-12 col-md-6 col-lg-3" key={plan.name}>
              <Box
                sx={{
                  position: "relative",
                  background: isDark
                    ? "rgba(30, 41, 59, 0.4)" // Slate 800 blur
                    : "rgba(255, 255, 255, 0.7)", // White blur
                  backdropFilter: "blur(16px)",
                  borderRadius: "28px",
                  padding: "40px 24px",
                  border: `1px solid ${isDark ? plan.borderColorDark : plan.borderColorLight}`,
                  boxShadow: isDark
                    ? `0 10px 30px -10px rgba(0,0,0,0.5), 0 0 20px -5px ${plan.glowColorDark}`
                    : `0 10px 30px -10px rgba(0,0,0,0.05), 0 0 20px -5px ${plan.glowColorLight}`,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: isDark
                      ? `0 20px 40px -15px rgba(0,0,0,0.6), 0 0 25px ${plan.glowColorDark}`
                      : `0 20px 40px -15px rgba(0,0,0,0.1), 0 0 25px ${plan.glowColorLight}`,
                    "& .feature-icon": {
                      transform: "scale(1.2)",
                      color: plan.nameColor,
                    }
                  },
                }}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: "-14px",
                      left: "50%",
                      transform: "translateX(-50%)",
                    }}
                  >
                    <Chip
                      label="Best Value"
                      sx={{
                        background: plan.btnBg,
                        color: "#fff",
                        fontWeight: 900,
                        fontSize: "0.7rem",
                        height: "28px",
                        boxShadow: `0 4px 15px ${plan.glowColorDark}`,
                        border: "none",
                      }}
                    />
                  </Box>
                )}

                <Typography
                  variant="subtitle2"
                  fontWeight={800}
                  align="center"
                  sx={{
                    color: plan.nameColor,
                    mb: 2,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase"
                  }}
                >
                  {plan.name}
                </Typography>

                {plan.name === "Free" && (
                  <Box sx={{ display: "flex", justifyContent: "center", gap: 0.5, mb: 1 }}>
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} sx={{ fontSize: 14, color: plan.nameColor, opacity: i < 3 ? 1 : 0.2 }} />
                    ))}
                  </Box>
                )}

                <Box sx={{ display: "flex", alignItems: "baseline", justifyContent: "center", mt: 2, mb: 4 }}>
                  <Typography variant="h3" fontWeight={900} sx={{ color: "text.primary", letterSpacing: "-0.04em" }}>
                    ₹{plan.price}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", ml: 1, fontWeight: 600 }}>
                    / mo
                  </Typography>
                </Box>

                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => handlePay(plan)}
                  sx={{
                    background: plan.btnBg,
                    borderRadius: "16px",
                    py: 1.5,
                    fontSize: "0.95rem",
                    fontWeight: 800,
                    textTransform: "none",
                    mb: 4,
                    boxShadow: isDark
                      ? `0 8px 20px -6px ${plan.glowColorDark}`
                      : `0 8px 20px -6px ${plan.glowColorLight}`,
                    "&:hover": {
                      background: plan.btnBg,
                      filter: "brightness(1.1)",
                      transform: "translateY(-1px)",
                    }
                  }}
                >
                  {plan.price === 0 ? "Get Started" : "Subscribe Now"}
                </Button>

                <Box sx={{ flexGrow: 1 }}>
                  {plan.features.map((feature, idx) => (
                    <Box key={idx} sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                      <CheckIcon
                        className="feature-icon"
                        sx={{
                          color: isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.2)",
                          fontSize: 18,
                          mr: 1.5,
                          transition: "all 0.3s ease"
                        }}
                      />
                      <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 500 }}>
                        {feature}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                {/* Aesthetic accent line at bottom */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    left: "20%",
                    right: "20%",
                    height: "3px",
                    background: `linear-gradient(90deg, transparent, ${plan.nameColor}, transparent)`,
                    opacity: 0.4,
                    borderRadius: "2px",
                  }}
                />
              </Box>
            </div>
          ))}
        </div>
      </div>
    </Box>
  );
}
