import styles from "./NotFound.module.scss";
import { Link } from "react-router";
function NotFound() {
    return (
    <div className={styles.notfound}>
      <h1>404</h1>
      <p>Oops! Trang bạn tìm không tồn tại.</p>
      <Link to="/" className={styles.button}>
        ⬅ Về Trang Chủ
      </Link>
    </div>
  );
}
export default NotFound;