import { Block } from "./Task4";

export default function Page() {
  const mouseEnterCallback = () => {
    console.log("Mouse entered block!");
  };

  const imgSrc = "/assets/example.png"; 
  const imgAlt = "Example Image";

  const content = "Hello, this is a text block";

  const userData = {
    country: "USA",
    street: "5th Avenue",
  };

  return (
    <div style={{ padding: 20, display: "flex", gap: 20 }}>
      
      {/* Block 1 — Image */}
      <Block
        mouseEnterCallback={mouseEnterCallback}
        renderContent={() => (
          <img src={imgSrc} alt={imgAlt} width={150} height={150} />
        )}
      />

      {/* Block 2 — Text */}
      <Block
        mouseEnterCallback={mouseEnterCallback}
        renderContent={() => <p style={{ fontSize: 18 }}>{content}</p>}
      />

      {/* Block 3 — Address */}
      <Block
        mouseEnterCallback={mouseEnterCallback}
        renderContent={() => (
          <address style={{ fontStyle: "normal" }}>
            country: {userData.country}, street: {userData.street}
          </address>
        )}
      />
    </div>
  );
}

