import type { Metadata } from 'next';
import { SiteHeader } from '@/components/layout/site-header';
import { Footer } from '@/components/sections/footer';

const SUPPORT_EMAIL = 'support@trainify.app';

export const metadata: Metadata = {
  title: 'Delete Your Account | حذف الحساب - TRAINIFY',
  description:
    'How to request deletion of your TRAINIFY account and associated data, what is deleted and what is retained.',
  alternates: { canonical: 'https://trainifypro.com/delete-account' },
  openGraph: {
    title: 'Delete Your TRAINIFY Account',
    url: 'https://trainifypro.com/delete-account',
    siteName: 'Trainify',
    type: 'website',
  },
};

const h2 = 'text-2xl font-bold text-text-primary mb-3';
const p = 'text-gray-600 leading-relaxed';
const li = 'text-gray-600 leading-relaxed';

export default function DeleteAccountPage() {
  return (
    <main>
      <SiteHeader />
      <article className="bg-background-secondary py-16 lg:py-24">
        <div className="container mx-auto px-4 max-w-3xl space-y-16">
          {/* English */}
          <div dir="ltr" lang="en" className="text-left space-y-8">
            <header>
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
                Delete Your TRAINIFY Account
              </h1>
              <p className={p}>
                This page explains how users of the TRAINIFY app (developer: TRAINIFY,
                package <span dir="ltr">com.mrazzak.trainify</span>) can request deletion of
                their account and associated data.
              </p>
            </header>

            <section>
              <h2 className={h2}>How to delete your account</h2>
              <p className={`${p} mb-2 font-semibold`}>Option 1: From inside the app</p>
              <ol className={`${li} list-decimal ps-6 space-y-1 mb-4`}>
                <li>Open the TRAINIFY app and log in.</li>
                <li>Go to the <strong>More</strong> tab.</li>
                <li>Scroll down and tap <strong>Delete Account</strong>.</li>
                <li>Confirm the deletion. This action cannot be undone.</li>
              </ol>
              <p className={`${p} mb-2 font-semibold`}>Option 2: By email</p>
              <p className={p}>
                Send an email to{' '}
                <a className="text-primary hover:underline" href={`mailto:${SUPPORT_EMAIL}?subject=Delete%20my%20account`}>
                  {SUPPORT_EMAIL}
                </a>{' '}
                from the email address registered on your account, with the subject
                &ldquo;Delete my account&rdquo;. We will verify your identity and process the
                request within 30 days.
              </p>
            </section>

            <section>
              <h2 className={h2}>Data that is deleted</h2>
              <ul className={`${li} list-disc ps-6 space-y-1`}>
                <li>Account data: name, email address, phone number, login credentials.</li>
                <li>Profile data: profile photo, date of birth, gender, height, weight, goals, injuries/limitations, InBody files.</li>
                <li>Coach profile data (for coaches): bio, gallery, certificates, achievements, payout details.</li>
                <li>Training data: assigned programs, workouts, nutrition plans, progress logs.</li>
                <li>Chat messages and attachments, and push notification device tokens.</li>
              </ul>
            </section>

            <section>
              <h2 className={h2}>Data that may be retained</h2>
              <ul className={`${li} list-disc ps-6 space-y-1`}>
                <li>Payment, subscription and invoice records, kept as required for accounting, tax and legal obligations.</li>
                <li>Security logs and backups, kept for a limited period for fraud prevention, security and dispute resolution, then removed.</li>
              </ul>
              <p className={`${p} mt-3`}>
                Retained data is kept only for the period required for these purposes or by
                applicable law, and is not used for any other purpose.
              </p>
            </section>
          </div>

          <hr className="border-gray-200" />

          {/* Arabic */}
          <div dir="rtl" lang="ar" className="text-right space-y-8">
            <header>
              <h2 className="text-4xl font-bold text-text-primary mb-4">
                حذف حساب TRAINIFY
              </h2>
              <p className={p}>
                توضح هذه الصفحة كيف يمكن لمستخدمي تطبيق TRAINIFY طلب حذف حسابهم والبيانات المرتبطة به.
              </p>
            </header>

            <section>
              <h3 className={h2}>طريقة حذف الحساب</h3>
              <p className={`${p} mb-2 font-semibold`}>الطريقة الأولى: من داخل التطبيق</p>
              <ol className={`${li} list-decimal ps-6 space-y-1 mb-4`}>
                <li>افتح تطبيق TRAINIFY وسجّل الدخول.</li>
                <li>اذهب إلى تبويب <strong>المزيد</strong>.</li>
                <li>مرر للأسفل واضغط على <strong>حذف الحساب</strong>.</li>
                <li>أكّد الحذف. لا يمكن التراجع عن هذا الإجراء.</li>
              </ol>
              <p className={`${p} mb-2 font-semibold`}>الطريقة الثانية: عبر البريد الإلكتروني</p>
              <p className={p}>
                أرسل رسالة إلى{' '}
                <a className="text-primary hover:underline" href={`mailto:${SUPPORT_EMAIL}?subject=Delete%20my%20account`}>
                  {SUPPORT_EMAIL}
                </a>{' '}
                من البريد المسجل في حسابك بعنوان &ldquo;حذف حسابي&rdquo;. سنتحقق من هويتك وننفذ الطلب خلال 30 يوماً.
              </p>
            </section>

            <section>
              <h3 className={h2}>البيانات التي يتم حذفها</h3>
              <ul className={`${li} list-disc ps-6 space-y-1`}>
                <li>بيانات الحساب: الاسم، البريد الإلكتروني، رقم الهاتف، وبيانات تسجيل الدخول.</li>
                <li>بيانات الملف الشخصي: الصورة، تاريخ الميلاد، الجنس، الطول، الوزن، الأهداف، الإصابات، ملفات InBody.</li>
                <li>بيانات المدرب: النبذة، الصور، الشهادات، الإنجازات، وبيانات استلام المستحقات.</li>
                <li>بيانات التدريب: البرامج والتمارين وخطط التغذية وسجلات التقدم.</li>
                <li>رسائل المحادثات ومرفقاتها ورموز الإشعارات.</li>
              </ul>
            </section>

            <section>
              <h3 className={h2}>البيانات التي قد يتم الاحتفاظ بها</h3>
              <ul className={`${li} list-disc ps-6 space-y-1`}>
                <li>سجلات المدفوعات والاشتراكات والفواتير للمدة اللازمة لأغراض محاسبية وضريبية وقانونية.</li>
                <li>سجلات الأمان والنسخ الاحتياطية لمدة محدودة لمنع الاحتيال وتسوية النزاعات، ثم تُزال.</li>
              </ul>
              <p className={`${p} mt-3`}>
                لا تُستخدم البيانات المحتفظ بها لأي غرض آخر، وتُحذف بانتهاء المدة المطلوبة.
              </p>
            </section>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
