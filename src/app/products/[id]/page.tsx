import { products } from "@/data/products";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./page.module.css";

interface PageProps {
    params: {
        id: string;
    };
}

// In Next.js 15+, params are promises, but lets assume standard access for now or handle async if needed based on version. 
// Given "create-next-app@latest", it's likely Next 14 or 15.
// For Next 15, params is a Promise. Let's make the component async and await params.

export default async function ProductDetailPage({ params }: PageProps) {
    // Awaiting params for Next.js 15 compatibility
    const resolvedParams = await params;
    const product = products.find((p) => p.id === resolvedParams.id);

    if (!product) {
        notFound();
    }

    return (
        <div className="container py-20">
            <Link href="/" className={styles.backLink}>← 돌아가기</Link>

            <div className={styles.detailCard}>
                <div className={styles.header}>
                    <span className={styles.badge}>{product.type}</span>
                    <h1 className={styles.title}>{product.name}</h1>
                    <p className={styles.description}>{product.description}</p>
                </div>

                <div className={styles.infoGrid}>
                    <div className={styles.infoItem}>
                        <span className={styles.label}>최고 금리</span>
                        <span className={styles.value}>{product.rate}%</span>
                    </div>
                    <div className={styles.infoItem}>
                        <span className={styles.label}>기간</span>
                        <span className={styles.value}>{product.period}</span>
                    </div>
                    <div className={styles.infoItem}>
                        <span className={styles.label}>최소 가입금액</span>
                        <span className={styles.value}>{product.minAmount.toLocaleString()}원</span>
                    </div>
                </div>

                <div className={styles.cta}>
                    <button className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                        가입하기
                    </button>
                </div>
            </div>
        </div>
    );
}
