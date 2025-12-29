export async function handler() {
  try {
    const response = await fetch("https://bhav-xd21.onrender.com/ping");

    return {
      statusCode: 200,
      body: "Render backend pinged successfully",
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: error.toString(),
    };
  }
}
