export type FlashcardCardListType = {
	question: string;
	answer: string;
};

export const flashCardList: FlashcardCardListType[] = [
	{
		question: "Apa perbedaan let, const, dan var?",
		answer:
			"let: block-scoped, bisa reassignment. const: block-scoped, tidak bisa reassignment. var: function-scoped.",
	},
	{
		question: "Apa perbedaan == dan === di JavaScript?",
		answer:
			"==: Membandingkan nilai dengan type coercion. ===: Membandingkan nilai dan tipe data tanpa coercion.",
	},
	{
		question: "Apa perbedaan null dan undefined?",
		answer:
			"undefined: Nilai belum diberikan. null: Nilai kosong yang ditetapkan secara eksplisit.",
	},
	{
		question: "Apa fungsi async/await dalam JavaScript?",
		answer:
			"Mempermudah penulisan asynchronous code dengan syntax yang menyerupai synchronous code. await menunggu Promise selesai.",
	},
];


