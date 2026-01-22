import styles from './RenderTime.module.scss';

const RenderTime = props => {

    const format = givenTime => {

        const milisecs = givenTime % 1000;

        const allSeconds = Math.floor(givenTime / 1000);
        const seconds = allSeconds % 60;

        const allMinutes = Math.floor(allSeconds / 60);
        const minutes = allMinutes % 60;

        const hours = Math.floor(allMinutes / 60);

        return(
            String(hours).padStart(2, '0') + ':' +
            String(minutes).padStart(2, '0') + ':' +
            String(seconds).padStart(2, '0') + ':' +
            String(milisecs).padStart(3, '0')
        );


    };

    const renderedTime = format(props.time);

    return(
        <div>

            <header className={styles.head}>Timer</header>

            <div className={styles.Timer}>
                {renderedTime}
            </div>

        </div>
    );
};

export default RenderTime;