import { useState, type ReactNode } from "react";

interface BlockProps {
  mouseEnterCallback: () => void;
  renderContent: () => ReactNode;
}

export const Block: React.FC<BlockProps> = ({ mouseEnterCallback, renderContent }) => {
  const [isActive, setActive] = useState(false);

  const mouseEnterHandler = () => {
    setActive(true);
    mouseEnterCallback();
  };

  return (
    <div
      onMouseEnter={mouseEnterHandler}
      className={isActive ? "active" : ""}
    >
      {renderContent()}
    </div>
  );
};

