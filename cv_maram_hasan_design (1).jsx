import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Briefcase, GraduationCap, Star, Globe } from "lucide-react";

export default function CV() {
  return (
    <div className="bg-gradient-to-tr from-gray-50 to-gray-200 min-h-screen p-10 flex justify-center">
      <Card className="w-full max-w-3xl shadow-2xl rounded-2xl overflow-hidden">
        <CardContent className="p-8 space-y-8">
          {/* Header */}
          <div className="text-center border-b pb-6">
            <h1 className="text-3xl font-bold text-gray-800">مرام محمود الحسن</h1>
            <div className="flex justify-center mt-2 space-x-6 text-gray-600">
              <div className="flex items-center space-x-2"><Phone size={18} /><span>098075347</span></div>
              <div className="flex items-center space-x-2"><Mail size={18} /><span>maramalhasan423@gmail.com</span></div>
              <div className="flex items-center space-x-2"><MapPin size={18} /><span>حلب – الكلاسة</span></div>
            </div>
          </div>

          {/* Job Title */}
          <section>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">المسمى الوظيفي المستهدف</h2>
            <p className="text-gray-800">مسؤولة إدخال بيانات / مساعد إداري / موظفة في برامج الحماية والتوعية</p>
          </section>

          {/* Objective */}
          <section>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">الهدف المهني</h2>
            <p className="text-gray-700 leading-relaxed">
              أسعى للعمل ضمن منظمة إنسانية مرموقة لأساهم في دعم المجتمع عبر تنفيذ أنشطة الحماية والتوعية وتقديم خدمات إدارية وبيانية دقيقة، مع تطوير خبراتي المهنية في بيئة عمل احترافية ودولية.
            </p>
          </section>

          {/* Experience */}
          <section>
            <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center"><Briefcase className="ml-2"/> الخبرة العملية</h2>
            <div className="space-y-2">
              <h3 className="font-semibold text-gray-800">شركة محروقات – إدخال بيانات / إشراف</h3>
              <span className="text-sm text-gray-600">2019 – 2023</span>
              <ul className="list-disc pr-6 text-gray-700 space-y-1">
                <li>إدخال وتحديث بيانات الأفراد والعائلات والمركبات بدقة ضمن النظام الإلكتروني.</li>
                <li>الإشراف على فريق عمل صغير ومتابعة إنجاز المهام اليومية بكفاءة.</li>
                <li>تطوير أساليب العمل لضمان جودة البيانات وسرعة الإنجاز.</li>
                <li>تنمية مهارات التواصل والتنسيق مع الموظفين والعملاء لحل المشكلات بفعالية.</li>
              </ul>
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center"><GraduationCap className="ml-2"/> التعليم</h2>
            <p className="text-gray-800">جامعة حلب – كلية الآداب والعلوم الإنسانية</p>
            <p className="text-gray-600">إجازة في اللغة الإنجليزية – 2023</p>
          </section>

          {/* Skills */}
          <section>
            <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center"><Star className="ml-2"/> المهارات</h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">المهارات التقنية:</h3>
                <ul className="list-disc pr-6 text-gray-700 space-y-1">
                  <li>إدخال بيانات ومعالجة معلومات</li>
                  <li>إجادة برامج Microsoft Office (Word, Excel, PowerPoint)</li>
                  <li>القدرة على العمل مع الأنظمة الإلكترونية الخاصة بالبيانات</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">المهارات الشخصية:</h3>
                <ul className="list-disc pr-6 text-gray-700 space-y-1">
                  <li>العمل بروح الفريق والتعاون</li>
                  <li>حل المشكلات واتخاذ القرارات</li>
                  <li>مهارات تنظيمية عالية وإدارة وقت فعّالة</li>
                  <li>القدرة على التكيف والعمل تحت الضغط</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Languages */}
          <section>
            <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center"><Globe className="ml-2"/> اللغات</h2>
            <ul className="list-disc pr-6 text-gray-700 space-y-1">
              <li>العربية: اللغة الأم</li>
              <li>الإنجليزية: ممتاز (قراءة – كتابة – محادثة)</li>
            </ul>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
