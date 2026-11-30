export const metadata = {
  title: "Kwaku AI Agent",
  description: "Your personal autonomous AI assistant",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        fontFamily: "Arial, sans-serif",
        background: "#101114",
        color: "#ffffff"
      }}>
        {children}
      </body>
    </html>
  );
}
