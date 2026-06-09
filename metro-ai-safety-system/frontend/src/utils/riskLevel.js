export const getRiskColor = (level) => {
  switch (level) {
    case "HIGH":
      return "red";

    case "MEDIUM":
      return "yellow";

    default:
      return "green";
  }
};