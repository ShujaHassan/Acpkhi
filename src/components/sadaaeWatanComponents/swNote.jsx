import { FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa';
import { HiOutlineInformationCircle } from 'react-icons/hi';

const SwNote = () => {
  return (
    <section id='note' className="bg-gradient-to-b from-yellow-50 to-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900">
            How to Participate in <span className="text-yellow-800">Sadaa-e-Watan</span>
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Follow these simple steps to submit your patriotic performance
          </p>
        </div>

        <div className="bg-white shadow-2xl rounded-3xl overflow-hidden divide-y divide-gray-200">
          {/* Step 1 */}
          <div className="p-6 sm:p-8 md:flex md:items-start">
            <div className="flex-shrink-0 bg-yellow-100 rounded-full p-4 md:mr-6 mb-4 md:mb-0">
              <span className="text-yellow-800 text-2xl font-bold">1</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Record Your Video</h3>
              <p className="mt-2 text-gray-700">
                Record a 3 minutes video of yourself performing a national/patriotic song.
                <br />
                <span className="font-semibold text-yellow-700">
                  The song must have original lyrics and composition.
                </span>
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="p-6 sm:p-8 md:flex md:items-start">
            <div className="flex-shrink-0 bg-yellow-100 rounded-full p-4 md:mr-6 mb-4 md:mb-0">
              <span className="text-yellow-800 text-2xl font-bold">2</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Post on Social Media</h3>
              <p className="mt-2 text-gray-700">Upload your video to your social media platform:</p>
              {/* <div className="mt-4 flex space-x-6 text-lg text-gray-700">
                <span className="inline-flex items-center">
                  <FaInstagram className="mr-2 text-pink-500" /> Instagram
                </span>
                <span className="inline-flex items-center">
                  <FaFacebook className="mr-2 text-blue-600" /> Facebook
                </span>
                <span className="inline-flex items-center">
                  <FaYoutube className="mr-2 text-red-600" /> YouTube
                </span>
              </div> */}
            </div>
          </div>

          {/* Step 3 */}
          <div className="p-6 sm:p-8 md:flex md:items-start">
            <div className="flex-shrink-0 bg-yellow-100 rounded-full p-4 md:mr-6 mb-4 md:mb-0">
              <span className="text-yellow-800 text-2xl font-bold">3</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Tag & Hashtag</h3>
              <p className="mt-2 text-gray-700">
                Follow and tag Arts Council of Pakistan, Karachi:
              </p>
              <div className="mt-3 bg-gray-100 p-4 rounded-lg text-gray-800 text-sm">
                <div className="mb-2">
                  <strong>Instagram:</strong> <span className="text-yellow-600">@acpkhiofficial</span>
                </div>
                <div>
                  <strong>Facebook:</strong> <span className="text-yellow-600">@acpkhi</span>
                </div>
              </div>
              <p className="mt-3 text-gray-700">
                <span className="font-semibold">Must use the hashtag:</span>{' '}
                <span className="bg-gray-200 px-2 py-1 rounded font-mono text-sm font-bold">#sadaaewatan</span>
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="p-6 sm:p-8 md:flex md:items-start">
            <div className="flex-shrink-0 bg-yellow-100 rounded-full p-4 md:mr-6 mb-4 md:mb-0">
              <span className="text-yellow-800 text-2xl font-bold">4</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Submit Your Entry</h3>
              <p className="mt-2 text-gray-700">
                Copy the link to your video post and paste it into the registration form along with your personal details.
              </p>
            </div>
          </div>

          {/* Important Note */}
          <div className="p-6 sm:p-8 bg-yellow-50 flex items-start gap-4">
            <HiOutlineInformationCircle className="h-6 w-6 text-red-500 mt-1" />
            <div>
              <h3 className="text-md font-bold text-red-800 mb-1">Important</h3>
              <p className="text-sm text-red-700">
                Your social media post must be <strong>public</strong> so the jury can view your entry.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="px-6 py-6 bg-gray-50 text-right">
            <a
              href="https://admin.acpkhi.com/sada%20e%20watan.php"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-semibold rounded-xl shadow-lg text-white bg-yellow-600 hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
            >
              Register Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SwNote;
