function addFloatingLeaves() {
    const floatingLeaves = document.createElement('div');
    floatingLeaves.className = 'floating-leaves';
    floatingLeaves.style.position = 'fixed';
    floatingLeaves.style.top = '0';
    floatingLeaves.style.left = '0';
    floatingLeaves.style.width = '100%';
    floatingLeaves.style.height = '100%';
    floatingLeaves.style.pointerEvents = 'none';
    floatingLeaves.style.zIndex = '-1';
    document.body.appendChild(floatingLeaves);

    const moreFloatingLeaves = document.createElement('div');
    moreFloatingLeaves.className = 'more-floating-leaves';
    moreFloatingLeaves.style.position = 'fixed';
    moreFloatingLeaves.style.top = '0';
    moreFloatingLeaves.style.left = '0';
    moreFloatingLeaves.style.width = '100%';
    moreFloatingLeaves.style.height = '100%';
    moreFloatingLeaves.style.pointerEvents = 'none';
    moreFloatingLeaves.style.zIndex = '-1';
    document.body.appendChild(moreFloatingLeaves);

    const sideLeaves = document.createElement('div');
    sideLeaves.className = 'side-leaves';
    sideLeaves.style.position = 'fixed';
    sideLeaves.style.top = '0';
    sideLeaves.style.width = '100%';
    sideLeaves.style.height = '100%';
    sideLeaves.style.pointerEvents = 'none';
    sideLeaves.style.zIndex = '-1';
    document.body.appendChild(sideLeaves);
}

document.addEventListener('DOMContentLoaded', addFloatingLeaves);
window.addEventListener('load', addFloatingLeaves);