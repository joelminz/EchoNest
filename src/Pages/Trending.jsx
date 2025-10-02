import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAccessToken, fetchTrending } from "../redux/slices/SpotifySlice";

function Trending() {
  const dispatch = useDispatch();
  const { trending, loading, error, accessToken } = useSelector((state) => state.spotify);
  console.log(trending)

  useEffect(() => {
    const fetchData = async () => {
      if (!accessToken) {
        await dispatch(getAccessToken());
      }
      dispatch(fetchTrending());
    };
    fetchData();
  }, [dispatch, accessToken]);

  if (loading) return <p className="text-center mt-5">Loading...</p>;
  if (error) return <p className="text-center text-danger mt-5">Error: {error}</p>;

  return (
    <div className="container mt-4">
      <h3 className="mb-4">🔥 Trending Now</h3>
      <div className="row">
        {trending.map((album) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-2" key={album.id}>
            <div className="card mt-4">
              <img
                src={album.images?.[0]?.url}
                className="card-img-top"
                alt={album.name}
              />
              <div className="card-body">
                <h6 className="card-title">{album.name}</h6>
                <p className="card-text">{album.artists[0]?.name}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Trending;
