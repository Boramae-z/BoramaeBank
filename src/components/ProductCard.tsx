import styles from './ProductCard.module.css';
import Link from 'next/link';

interface ProductProps {
    id: string;
    name: string;
    rate: number;
    type: string;
    description: string;
}

export default function ProductCard({ id, name, rate, type, description }: ProductProps) {
    return (
        <Link href={`/products/${id}`} className={styles.card}>
            <div className={styles.header}>
                <span className={styles.badge}>{type}</span>
                <h3 className={styles.title}>{name}</h3>
            </div>
            <p className={styles.description}>{description}</p>
            <div className={styles.footer}>
                <div className={styles.rateContainer}>
                    <span className={styles.rateLabel}>연 최고</span>
                    <span className={styles.rate}>{rate}%</span>
                </div>
                <button className="btn btn-primary">가입하기</button>
            </div>
        </Link>
    );
}
