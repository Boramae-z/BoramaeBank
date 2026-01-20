import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div>
                        <h3 className={styles.logo}>BoramaePay</h3>
                        <p className={styles.text}>
                            고객님의 소중한 자산을 안전하게 지키는 파트너가 되겠습니다.
                        </p>
                    </div>
                    <div>
                        <h4 className={styles.heading}>고객센터</h4>
                        <p className={styles.text}>1588-0000</p>
                        <p className={styles.text}>평일 09:00 ~ 18:00</p>
                    </div>
                </div>

                <div className={styles.divider} />

                <div className={styles.legal}>
                    <p>
                        본 서비스 내 예금성 상품의 계약 주체는 보라매페이가 아닌 해당 금융회사이며,
                        상품 가입은 해당 금융회사를 통해 진행됩니다.
                    </p>
                    <p className={styles.copyright}>
                        © 2026 BoramaePay. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
