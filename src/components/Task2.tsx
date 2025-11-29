import React, { memo, useCallback } from 'react';


const MainComponent: React.FC = () => {
    const makeLog = useCallback(() => {
        console.log('hi from MainComponent');
    }, []); 

    return (
        <>
            <ChildComponent makeLog={makeLog} />
        </>
    );
};


interface ChildProps {
    makeLog: () => void;
}


const ChildComponent: React.FC<ChildProps> = memo(({ makeLog }) => {
    return (
        <button onClick={makeLog}>
            say Hi from ChildComponent
        </button>
    );
});

export default MainComponent;

