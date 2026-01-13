import { Briefcase } from 'lucide-react';

export default function Careers() {
  const benefits = [
    {
      imageUrl: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      title: 'Collaborative Culture',
      description: 'Work with a talented team of researchers and evaluators',
    },
    {
      imageUrl: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      title: 'Professional Growth',
      description: 'Continuous learning opportunities and career development',
    },
    {
      imageUrl: 'https://images.pexels.com/photos/3184398/pexels-photo-3184398.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      title: 'Meaningful Work',
      description: 'Make a real impact on education and business outcomes',
    },
    {
      imageUrl: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      title: 'Flexible Environment',
      description: 'Work-life balance and remote work options',
    },
  ];

  return (
    <div className="pt-20">
      <section className="relative py-20 text-white">
        <img
          src="https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt="Job Openings"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900 opacity-70"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Job Openings</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Join our team of dedicated researchers and evaluators
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xl text-gray-700 leading-relaxed">
              Thank you for your interest in InnovativeJax.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-8 text-center mb-16 relative overflow-hidden">
            <img
              src="https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Current Openings"
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
            <div className="relative z-10">
              <Briefcase className="w-16 h-16 text-blue-800 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Current Openings
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                At this time there are no job openings available.
              </p>
              <p className="text-gray-600">
                However, we're always interested in connecting with talented professionals.
                Please submit your information below to join our talent pool.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Work With Us?
            </h2>
            <p className="text-xl text-gray-600">
              Join a team that values excellence, collaboration, and innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center border border-gray-100 flex flex-col items-center"
              >
                <div className="w-24 h-24 mb-4 rounded-full overflow-hidden shadow-md">
                  <img
                    src={benefit.imageUrl}
                    alt={benefit.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Join Our Talent Pool
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Interested in future opportunities? Please send your resume and cover letter to our email address below.
            </p>
            <a
              href="mailto:info@innovativejax.com"
              className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10 transition duration-300 ease-in-out shadow-lg"
            >
              Email Your Application to info@innovativejax.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
