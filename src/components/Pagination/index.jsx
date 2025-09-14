import styles from "./Pagination.module.scss";
function Pagination({ currentPage, totalPages, onPageChange }) {
    const handleClick = (page) => {
        if (page !== currentPage) {
            onPageChange(page)
        }
    }
    return (
        <div className={styles.pagination}>
            <button
                className={styles.buttonControl}
                disabled={currentPage === 1}
                onClick={() => handleClick(1)}
            >
                First
            </button>
            <button
                className={styles.buttonControl}
                disabled={currentPage === 1}
                onClick={() => handleClick(currentPage - 1)}
            >Pre</button>
            <ul className={styles.paginationList}>
                {Array(totalPages).fill(null).map((_, index) => {
                    const page = index + 1;
                    return (
                        <li key={index} 
                            className={`${styles.pageItem} ${page === currentPage ? styles.active : ""}`}
                            onClick={() => handleClick(page)}
                        >{page}</li>
                    )
                })}
            </ul>
            <button
                className={styles.buttonControl}
                disabled={currentPage === totalPages}
                onClick={() => handleClick(currentPage + 1)}
            >Next</button>
            <button
                className={styles.buttonControl}
                disabled={currentPage === totalPages}
                onClick={() => handleClick(totalPages)}
            >Last</button>

        </div>
    )
}

export default Pagination