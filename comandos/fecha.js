module.exports = () => {
  const hoy = new Date();
  console.log(`📅 Hoy es: ${hoy.toLocaleDateString()} - ${hoy.toLocaleTimeString()}`);
};