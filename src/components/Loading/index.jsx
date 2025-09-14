import styles from "./Loading.module.scss";
function Loading() {
    return (
        <div className={styles.loadingOverlay}>
            <div className={styles.spinner}></div>
            <p className={styles.text}>Loading...</p>
        </div>
    );
}
export default Loading;