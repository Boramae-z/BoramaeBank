import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    Boramae<span className={styles.logoHighlight}>Pay</span>
                </Link>

                <div className={styles.links}>
                    <Link href="/" className={styles.link}>예금</Link>
                    <Link href="/" className={styles.link}>적금</Link>
                    <Link href="/" className={styles.link}>대출</Link>
                    <Link href="/" className={styles.link}>고객센터</Link>
                </div>

                <div className={styles.auth}>
                    <button className="btn btn-primary">로그인</button>
                </div>
            </div>
        </nav>
    );
}
