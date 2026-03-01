import { assets, testimonialsData } from '../assets/assets';

const Testimonial = () => {
  return (
    <div
      className="container mx-auto py-10 lg:px-32 w-full overflow-hidden"
      id="Testimonials"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        Customer{' '}
        <span className="underline underline-offset-4 decoration-1 font-light">
          Testimonials
        </span>
      </h1>
      <p className="text-center text-gray-500 mb-12 max-w-80 mx-auto">
        Real Stories from Those Who Found Home with Us
      </p>

      {/* Horizontal scroll container */}
      <div className="flex gap-8 overflow-x-auto no-scrollbar px-4 pb-6">
        {testimonialsData.map((testimonial, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[320px] border border-gray-200 shadow-lg rounded-xl px-8 py-10 text-center bg-white"
          >
            <img
              className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              src={testimonial.image}
              alt={testimonial.alt}
            />
            <h2 className="text-xl text-gray-800 font-semibold">{testimonial.name}</h2>
            <p className="text-gray-500 mb-4 text-sm">{testimonial.title}</p>
            <div className="flex justify-center gap-1 mb-4">
              {Array.from({ length: testimonial.rating }, (_, i) => (
                <img key={i} src={assets.star_icon} alt="star" className="w-5 h-5" />
              ))}
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              {testimonial.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
