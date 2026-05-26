export default function PrivacyNote() {
  return (
    <section className="motion-card rounded-2xl border border-white/10 bg-white/95 p-6 text-slate-900 shadow-2xl shadow-black/30">
      <div className="max-w-4xl">
        <h2 className="text-2xl font-semibold text-slate-950">
          Таны нууц үг хэрхэн хамгаалагдах вэ?
        </h2>
        <div className="mt-4 grid gap-4 text-sm leading-6 text-slate-600 md:grid-cols-2">
          <p>
            Энэ апп таны нууц үгийг хадгалахгүй, браузерын санах ойд бичихгүй,
            мөн аналитик руу илгээхгүй. Бат бөх байдлын шалгалт таны браузерт
            хийгдэнэ.
          </p>
          <p>
            Алдагдсан жагсаалтыг шалгах үед нууц үгийг SHA-1 хэш гэж нэрлэдэг
            нэг чиглэлтэй хурууны хээ болгон хувиргана. Тэр хэшийн эхний 5
            тэмдэгтийг л Have I Been Pwned руу илгээнэ.
          </p>
          <p>
            Таны бодит нууц үг Have I Been Pwned руу хэзээ ч илгээгдэхгүй.
            Бүтэн хэш ч илгээгдэхгүй. Тааруулж шалгах үйлдэл энэ апп дотор
            хийгдэнэ.
          </p>
          <p>
            Гэсэн ч бодит нууц үгээ хаана оруулж байгаадаа анхаараарай. Зөвхөн
            итгэдэг сайт эсвэл өөрийн ажиллуулж буй хувилбарыг ашиглаарай.
          </p>
        </div>
      </div>
    </section>
  );
}
